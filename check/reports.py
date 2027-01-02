#!/usr/bin/env python3
"""Compares the check of XBRL reports with Arelle, the open-source XBRL processor that regulators use.

For every filing Arelle's own Calculations 1.1 code ("round to nearest") and the library read the same report and the
same calculation links. Compared are the sums that were judged and the sums that do not add up, each told by its role,
total, period, dimensions and unit.

The filings are real reports to the SEC. They are not part of this repository; they come from
https://github.com/dgunning/edgartools at commit ceae06429f6f0102ef0803281443da4c29cac75d, folders
tests/fixtures/xbrl, tests/fixtures/statement-fidelity and data/xbrl/datafiles. A filing is a folder with a report
(*_htm.xml or name-date.xml) and its calculation links (*_cal.xml).

    python check/reports.py FOLDER...            with stand-in taxonomies, without a network
    python check/reports.py --real FOLDER...     with the taxonomies of the filings, fetched from the network

A stand-in taxonomy declares the names that occur in a report and its links, as decimal items with their period type,
so that Arelle's calculation code runs on the real numbers and links. It needs nothing else of a taxonomy.

Needs arelle-release, node, and the library as proof/library.wasm:
    blood build proof.run --target wasm32-unknown-unknown --emit cdylib --release -o proof/library.wasm
"""

import argparse
import collections
import datetime
import hashlib
import json
import pathlib
import re
import shutil
import subprocess
import sys
import tempfile
from xml.sax.saxutils import quoteattr

from arelle import Cntlr, XbrlConst
from arelle.ValidateXbrlCalcs import INCONSISTENT, NIL_FACT_SET, ValidateCalcsMode, ValidateXbrlCalcs
from lxml import etree

LAB = pathlib.Path(__file__).resolve().parent.parent / "proof" / "lab.mjs"
XBRLI = "http://www.xbrl.org/2003/instance"
LINK = "http://www.xbrl.org/2003/linkbase"
XLINK = "http://www.w3.org/1999/xlink"
BRIDGE = """
const { call } = await import(process.argv[1]);
const parts = [];
for await (const part of process.stdin) parts.push(part);
process.stdout.write(JSON.stringify(call(Buffer.concat(parts).toString("utf8"))));
"""
ARCROLES = (XbrlConst.summationItem, XbrlConst.summationItem11)


def parse(path):
    return etree.parse(str(path), etree.XMLParser(huge_tree=True, resolve_entities=False)).getroot()


def text_of(path):
    """The text of a file in the encoding that it names, without a byte order mark."""
    data = path.read_bytes()
    named = re.match(rb"""(?:\xef\xbb\xbf)?<\?xml[^>]*encoding=["']([A-Za-z0-9._-]+)""", data)
    return data.decode(named.group(1).decode() if named else "utf-8-sig").lstrip("\ufeff")


def filings(folders):
    """(folder, report, links) for every folder that has both."""
    found = []
    for top in folders:
        top = pathlib.Path(top)
        for folder in sorted({path.parent for path in top.rglob("*_cal.xml")}):
            links = sorted(folder.glob("*_cal.xml"))[0]
            reports = [path for path in sorted(folder.glob("*.xml"))
                       if re.search(r"(_htm|^[A-Za-z]+-\d{8})\.xml$", path.name)
                       and parse(path).tag == "{%s}xbrl" % XBRLI]
            if reports:
                found.append((str(folder.relative_to(top.parent)), reports[0], links))
    return found


# The library. ---------------------------------------------------------------------------------------------------

def ask_library(report, links):
    report, links = text_of(report), text_of(links)
    request = f"P|check_report|{len(report.encode())}|{report}{links}"
    run = subprocess.run(["node", "--input-type=module", "-e", BRIDGE, LAB.as_uri()], input=request.encode(),
                         capture_output=True, timeout=300, check=False)
    if run.returncode:
        raise RuntimeError(run.stderr.decode()[-500:])
    reply = json.loads(run.stdout)
    if "json" not in reply:
        raise RuntimeError(reply.get("error") or reply.get("trap"))
    return reply["json"]


# What a sum is told by, in the same form for both. ---------------------------------------------------------------

def plain(text):
    return re.sub(r"[^a-z0-9]", "", text.lower())


def dimension_name(local):
    return plain(re.sub(r"(Axis|Member)$", "", local))


def library_key(total, role, when, members, currency, typed):
    pairs = []
    for member in members:
        axis, _, value = member.partition(":")
        # The content of a typed dimension has no prescribed form.
        pairs.append((plain(axis), "" if plain(axis) in typed else plain(value)))
    return (total, plain(role), when, tuple(sorted(pairs)), plain(currency))


def arelle_key(role, concept, context, unit):
    day = datetime.timedelta(days=1)
    if context.isForeverPeriod:
        when = "forever"
    elif context.isInstantPeriod:
        when = f"on {(context.instantDatetime - day).date()}"
    else:
        when = f"{context.startDatetime.date()} to {(context.endDatetime - day).date()}"
    members = []
    for name, value in context.qnameDims.items():
        members.append((dimension_name(name.localName),
                        dimension_name(value.memberQname.localName) if value.isExplicit else ""))
    top, under = unit.measures
    currency = " * ".join(sorted(m.localName for m in top)) + "".join(f" / {m.localName}" for m in under)
    return (concept.id, plain(role.rstrip("/").rsplit("/", 1)[-1]), when, tuple(sorted(members)), plain(currency))


# The stand-in taxonomy. ------------------------------------------------------------------------------------------

def stand_in(report, links, folder, cntlr):
    """Writes the report, its links and small schemas into `folder`, the standard schemas into Arelle's cache."""
    instance, linkbase = parse(report), parse(links)
    namespaces = {}
    for element in instance.iter("*"):
        namespaces.update({k: v for k, v in element.nsmap.items() if k and k not in namespaces})
    schema_ref = instance.find("{%s}schemaRef" % LINK).get("{%s}href" % XLINK)
    # What the facts tell about each name: the kind of period, and whether it is a number.
    periods = {c.get("id"): "instant" if c.find(".//{%s}instant" % XBRLI) is not None else "duration"
               for c in instance.findall("{%s}context" % XBRLI)}
    facts = {}
    for element in instance.iter("*"):
        context = element.get("contextRef")
        if context:
            name = f"{element.prefix}_{etree.QName(element).localname}"
            facts[name] = (periods.get(context.strip(), "duration"), element.get("unitRef") is not None)
    documents = collections.defaultdict(lambda: ({}, {}))  # address -> (elements, roles)
    documents[schema_ref]  # the main schema is there in any case
    for element in linkbase.iter("{%s}loc" % LINK, "{%s}roleRef" % LINK):
        address, _, fragment = element.get("{%s}href" % XLINK).partition("#")
        if element.tag.endswith("roleRef"):
            documents[address][1][element.get("roleURI")] = fragment
        else:
            documents[address][0][fragment] = True
    for role in linkbase.iter("{%s}calculationLink" % LINK):
        uri = role.get("{%s}role" % XLINK)
        if uri != "http://www.xbrl.org/2003/role/link" and not any(uri in roles for _, roles in documents.values()):
            documents[schema_ref][1][uri] = f"role{len(documents[schema_ref][1])}"

    targets, paths = {}, {}
    for number, (address, (elements, _)) in enumerate(documents.items()):
        prefixes = collections.Counter(name.split("_", 1)[0] for name in elements)
        prefix = prefixes.most_common(1)[0][0] if prefixes else ""
        targets[address] = (prefix, namespaces.get(prefix, f"http://stand-in.invalid/{number}/{prefix}"))
        paths[address] = (pathlib.Path(cntlr.webCache.urlToCacheFilepath(address)) if "://" in address
                          else folder / address)
    for address, (elements, roles) in documents.items():
        prefix, namespace = targets[address]
        lines = ['<?xml version="1.0" encoding="utf-8"?>',
                 f'<xsd:schema xmlns:xsd="http://www.w3.org/2001/XMLSchema" xmlns:xbrli="{XBRLI}" '
                 f'xmlns:link="{LINK}" xmlns:xlink="{XLINK}" targetNamespace={quoteattr(namespace)} '
                 'elementFormDefault="qualified">',
                 "<xsd:annotation><xsd:appinfo>"]
        if address == schema_ref:
            lines.append(f'<link:linkbaseRef xlink:type="simple" xlink:href={quoteattr(links.name)} '
                         'xlink:arcrole="http://www.w3.org/1999/xlink/properties/linkbase"/>')
        for uri, fragment in roles.items():
            lines.append(f"<link:roleType roleURI={quoteattr(uri)} id={quoteattr(fragment)}>"
                         "<link:usedOn>link:calculationLink</link:usedOn></link:roleType>")
        lines.append("</xsd:appinfo></xsd:annotation>")
        lines.append(f'<xsd:import namespace="{XBRLI}" '
                     'schemaLocation="http://www.xbrl.org/2003/xbrl-instance-2003-12-31.xsd"/>')
        if address == schema_ref:
            for other in documents:
                if other != schema_ref and targets[other][1] != namespace:
                    lines.append(f"<xsd:import namespace={quoteattr(targets[other][1])} "
                                 f"schemaLocation={quoteattr(other)}/>")
        for name in elements:
            period, numeric = facts.get(name, ("duration", True))
            kind = "xbrli:decimalItemType" if numeric else "xbrli:stringItemType"
            lines.append(f"<xsd:element id={quoteattr(name)} name={quoteattr(name.split('_', 1)[-1])} "
                         f'type="{kind}" substitutionGroup="xbrli:item" nillable="true" xbrli:periodType="{period}"/>')
        lines.append("</xsd:schema>")
        paths[address].parent.mkdir(parents=True, exist_ok=True)
        paths[address].write_text("\n".join(lines), encoding="utf-8")
    shutil.copy(report, folder / report.name)
    shutil.copy(links, folder / links.name)
    return folder / report.name


def with_taxonomy(report, links, folder):
    """A copy of the filing for the real taxonomies, or None when the filing has no schema of its own.

    Some of the filings here have other file names than their schema says, and only the calculation links are needed.
    So the schema of the copy refers to exactly these links, and it has the name under which report and links ask."""
    wanted = parse(report).find("{%s}schemaRef" % LINK).get("{%s}href" % XLINK)
    schemas = sorted(report.parent.glob("*.xsd")) + sorted(report.parent.glob("*.xsd.xml"))
    if not schemas or "://" in wanted:
        return None
    asked = {element.get("{%s}href" % XLINK).partition("#")[0] for element in parse(links).iter("{%s}loc" % LINK)}
    asked = sorted(name for name in asked if "://" not in name)
    name = asked[0] if len(asked) == 1 else wanted
    schema = etree.parse(str(schemas[0]), etree.XMLParser(huge_tree=True, resolve_entities=False))
    for old in schema.getroot().findall(".//{%s}linkbaseRef" % LINK):
        old.getparent().remove(old)
    annotation = etree.Element("{http://www.w3.org/2001/XMLSchema}annotation")
    appinfo = etree.SubElement(annotation, "{http://www.w3.org/2001/XMLSchema}appinfo")
    etree.SubElement(appinfo, "{%s}linkbaseRef" % LINK, {
        "{%s}type" % XLINK: "simple", "{%s}href" % XLINK: links.name,
        "{%s}arcrole" % XLINK: "http://www.w3.org/1999/xlink/properties/linkbase"})
    # Annotations stand before the declarations, and after the imports.
    children = list(schema.getroot())
    last = max((i for i, child in enumerate(children) if str(child.tag).endswith("}import")), default=-1)
    schema.getroot().insert(last + 1, annotation)
    schema.write(str(folder / name), xml_declaration=True, encoding="utf-8")
    instance = etree.parse(str(report), etree.XMLParser(huge_tree=True, resolve_entities=False))
    instance.getroot().find("{%s}schemaRef" % LINK).set("{%s}href" % XLINK, name)
    instance.write(str(folder / report.name), xml_declaration=True, encoding="utf-8")
    shutil.copy(links, folder / links.name)
    return folder / report.name


# Arelle. ---------------------------------------------------------------------------------------------------------

def ask_arelle(cntlr, entry, stood_in, arcs_expected):
    """The sums that Arelle judges, those that it finds inconsistent, those that it stops at, and the typed axes."""
    model = cntlr.modelManager.load(str(entry))
    try:
        if model.modelDocument is None:
            raise RuntimeError("Arelle cannot load the report")
        if stood_in:
            model.hasXDT = True  # dimensions are compared as dimensions, whatever their order
        check = ValidateXbrlCalcs(model, ValidateCalcsMode.ROUND_TO_NEAREST)
        found = list(check.validate())
        links = collections.defaultdict(list)  # (role, total) -> relationships
        for arcrole, role, link, arc in list(model.baseSets):
            if arcrole in ARCROLES and role and link and arc:
                for total, relations in model.relationshipSet(arcrole, role, link, arc).fromModelObjects().items():
                    links[role, total].extend(relations)
        if not links and arcs_expected:
            raise RuntimeError("Arelle sees no calculation links")
        root = model.modelDocument.xmlRootElement
        judged, stopped, keys = collections.Counter(), collections.Counter(), {}
        for (role, total), relations in links.items():
            items = [r.toModelObject for r in relations if r.toModelObject is not None]
            bound = set()
            for item in items:
                bound |= check.sumConceptBindKeys.get(total, set()) & check.itemConceptBindKeys.get(item, set())
            for key in bound:
                ancestor, context_hash, unit = key
                stated = check.sumFacts.get((total, ancestor, context_hash, unit))
                if ancestor is not root or not stated:
                    continue
                low = check.consistentFactValueInterval(stated)[1][0]
                ends = [check.consistentFactValueInterval(facts)[1][0] for item in items
                        if (facts := check.itemFacts.get((item, ancestor, context_hash, unit)))]
                if low is NIL_FACT_SET or all(end is NIL_FACT_SET for end in ends):
                    continue
                name = arelle_key(role, total, stated[0].context, stated[0].unit)
                (stopped if low is INCONSISTENT or any(end is INCONSISTENT for end in ends) else judged)[name] += 1
                keys[role, total.qname, context_hash, unit] = name
        wrong = collections.Counter()
        for message in found:
            if not message.codes.startswith("calc11e:inconsistentCalculation") \
                    if isinstance(message.codes, str) else "calc11e:inconsistentCalculation" not in str(message.codes):
                continue
            args = message.args
            context = model.contexts[args["contextID"]]
            unit = model.units[args["unitID"]]
            role = args["linkrole"]
            total = next(t for r, t in links if r == role and t.qname == args["concept"])
            wrong[arelle_key(role, total, context, unit)] += 1
        typed = {dimension_name(name.localName) for context in model.contexts.values()
                 for name, value in context.qnameDims.items() if not value.isExplicit}
        return judged, wrong, stopped, typed
    finally:
        model.close()


def compare(name, report, links, cntlr, real, no_network):
    note = ""
    with tempfile.TemporaryDirectory() as folder:
        folder = pathlib.Path(folder)
        arcs = parse(links).find(".//{%s}calculationArc" % LINK) is not None
        entry = with_taxonomy(report, links, folder) if real else None
        if entry:
            judged, wrong, stopped, typed = ask_arelle(cntlr, entry, False, arcs)
        else:
            # Stand-ins go into a cache of their own, so that they never take the place of a real taxonomy.
            kept = cntlr.webCache.cacheDir, cntlr.webCache.workOffline
            cntlr.webCache.cacheDir, cntlr.webCache.workOffline = no_network, True
            try:
                judged, wrong, stopped, typed = ask_arelle(cntlr, stand_in(report, links, folder, cntlr), True, arcs)
            finally:
                cntlr.webCache.cacheDir, cntlr.webCache.workOffline = kept
            note = " (stand-in taxonomy: the filing has no schema)" if real else ""
    reply = ask_library(report, links)
    mine, mine_wrong = collections.Counter(), collections.Counter()
    for found in reply["sums"]:
        key = library_key(found["total"]["concept"], found["role"], found["when"], found["members"],
                          " * ".join(sorted(found["currency"].split(" * "))), typed)
        mine[key] += 1
        if found["verdict"] == "does not add up":
            mine_wrong[key] += 1
    differences = []
    for title, theirs, ours in (("judged", judged, mine), ("does not add up", wrong, mine_wrong)):
        differences += [(title, "only Arelle", key) for key in (theirs - ours).elements()]
        differences += [(title, "only the library", key) for key in (ours - theirs).elements()]
    print(f"{name}: {sum(mine.values())} sums judged (Arelle {sum(judged.values())}), "
          f"{sum(mine_wrong.values())} do not add up (Arelle {sum(wrong.values())}), "
          f"{len(reply['skipped'])} not judged (Arelle {sum(stopped.values())}), {len(differences)} differences{note}")
    for title, who, key in differences[:6]:
        print(f"    {title}, {who}: {key}")
    return sum(mine.values()), len(differences)


def main():
    options = argparse.ArgumentParser(description=__doc__.split("\n")[0])
    options.add_argument("folders", nargs="+")
    options.add_argument("--real", action="store_true", help="use the real taxonomies, from the network")
    options.add_argument("--cache", help="Arelle's cache for the real taxonomies")
    options = options.parse_args()
    found = filings(options.folders)
    with tempfile.TemporaryDirectory() as no_network:
        cntlr = Cntlr.Cntlr(logFileName="logToBuffer")
        cntlr.webCache.workOffline = False
        if options.cache:
            cntlr.webCache.cacheDir = options.cache
        seen, count, sums, differences, failed = {}, 0, 0, 0, 0
        for name, report, links in found:
            same = hashlib.sha256(report.read_bytes() + b"\0" + links.read_bytes()).hexdigest()
            if same in seen:
                print(f"{name}: the same files as {seen[same]}")
                continue
            seen[same] = name
            count += 1
            try:
                judged, different = compare(name, report, links, cntlr, options.real, no_network)
                sums += judged
                differences += different
            except Exception as error:  # one filing that cannot be read does not hide the others
                failed += 1
                print(f"{name}: NOT COMPARED: {type(error).__name__}: {str(error)[:300]}")
            sys.stdout.flush()
            cntlr.logHandler.clearLogBuffer()
    print(f"{count} filings, {sums} sums, {differences} differences" + (f", {failed} not compared" if failed else ""))
    sys.exit(1 if differences or failed or not count else 0)


if __name__ == "__main__":
    main()
