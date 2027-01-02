// The files of the Excel add-in that depend on the functions: table.js and functions.json. Also the manifest and
// the icons. Called by connect/generate.mjs.
import { mkdirSync, writeFileSync } from "node:fs";
import { deflateSync } from "node:zlib";
import { KIND, root } from "../lib/core.mjs";

const SITE = "https://blood-finance.pranavdhabale.workers.dev";
const VERSION = "1.1.0.0";
const NAMESPACE = "FINANCE";

/** Excel wants three letters at least. */
export const excelName = (name) => (name === "ln" ? "NATURAL_LOG" : name.toUpperCase());

const short = (text, most) => (text.length <= most ? text : `${text.slice(0, most - 3)}...`);
const choices = (input) => [
  ...(input.choices || []).map((c) => `${c.name} = ${c.about}`),
  ...(input.columns || []).map((c) => `column ${c.name} = ${c.about}`),
].join("; ");
const about = (input) => input.about + (input.default === undefined ? "" : ` (if left out: ${input.default})`);

export function metadata(list) {
  const lists = new Set(["numbers", "dated", "rows"]);
  const matrix = { dimensionality: "matrix" };
  const calculation = (f) => ({
    id: excelName(f.name),
    name: excelName(f.name),
    description: short(`${f.asks} Gives ${f.gives}.`, 250),
    helpUrl: `${SITE}/excel/`,
    parameters: f.inputs.map((i) => ({
      name: i.name,
      description: short(i.choices || i.columns ? `${about(i)}: ${choices(i)}` : about(i), 250),
      type: "any",
      dimensionality: lists.has(i.kind) ? "matrix" : "scalar",
      ...(i.required ? {} : { optional: true }),
    })),
    result: matrix,
    options: { requiresParameterAddresses: true },
  });
  return {
    functions: [
      ...list.map(calculation),
      {
        id: "STEPS",
        name: "STEPS",
        description: "The working of a calculation, one line in each row.",
        helpUrl: `${SITE}/excel/`,
        parameters: [
          { name: "function", description: 'the name of the function, such as "emi"', type: "string" },
          { name: "values", description: "the inputs, in their order", type: "any", dimensionality: "matrix", repeating: true },
        ],
        result: matrix,
        options: { requiresParameterAddresses: true },
      },
      {
        id: "LINK",
        name: "LINK",
        description: "A link that opens the working of a calculation on a page.",
        helpUrl: `${SITE}/excel/`,
        parameters: [
          { name: "function", description: 'the name of the function, such as "emi"', type: "string" },
          { name: "values", description: "the inputs, in their order", type: "any", dimensionality: "matrix", repeating: true },
        ],
        result: matrix,
        options: { requiresParameterAddresses: true },
      },
      {
        id: "LIST",
        name: "LIST",
        description: "The functions of blood-finance, or the inputs of one.",
        helpUrl: `${SITE}/excel/`,
        parameters: [{ name: "words", description: "words to look for, or the name of one function", type: "string", optional: true }],
        result: matrix,
      },
    ],
  };
}

export function manifest() {
  const url = (file) => `${SITE}/excel/${file}`;
  const icons = [16, 32, 80].map((s) => `<bt:Image size="${s}" resid="Icon.${s}"/>`).join("");
  return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<OfficeApp xmlns="http://schemas.microsoft.com/office/appforoffice/1.1"
  xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
  xmlns:bt="http://schemas.microsoft.com/office/officeappbasictypes/1.0"
  xmlns:ov="http://schemas.microsoft.com/office/taskpaneappversionoverrides" xsi:type="TaskPaneApp">
  <Id>6f1d8c0e-3b5a-4c9e-9a57-2d1b7e4f8a63</Id>
  <Version>${VERSION}</Version>
  <ProviderName>Pranav Dhabale</ProviderName>
  <DefaultLocale>en-US</DefaultLocale>
  <DisplayName DefaultValue="blood-finance"/>
  <Description DefaultValue="Finance that shows its work: loans, returns, bonds, tax and more, worked out inside Excel."/>
  <IconUrl DefaultValue="${url("icon-32.png")}"/>
  <HighResolutionIconUrl DefaultValue="${url("icon-64.png")}"/>
  <SupportUrl DefaultValue="https://github.com/dpraanav558-glitch/blood-finance/issues"/>
  <AppDomains>
    <AppDomain>${SITE}</AppDomain>
  </AppDomains>
  <Hosts>
    <Host Name="Workbook"/>
  </Hosts>
  <Requirements>
    <Sets DefaultMinVersion="1.1">
      <Set Name="SharedRuntime" MinVersion="1.1"/>
    </Sets>
  </Requirements>
  <DefaultSettings>
    <SourceLocation DefaultValue="${url("")}"/>
  </DefaultSettings>
  <Permissions>ReadWriteDocument</Permissions>
  <VersionOverrides xmlns="http://schemas.microsoft.com/office/taskpaneappversionoverrides" xsi:type="VersionOverridesV1_0">
    <Hosts>
      <Host xsi:type="Workbook">
        <Runtimes>
          <Runtime resid="Page.Url" lifetime="long"/>
        </Runtimes>
        <AllFormFactors>
          <ExtensionPoint xsi:type="CustomFunctions">
            <Script>
              <SourceLocation resid="Script.Url"/>
            </Script>
            <Page>
              <SourceLocation resid="Page.Url"/>
            </Page>
            <Metadata>
              <SourceLocation resid="Metadata.Url"/>
            </Metadata>
            <Namespace resid="Namespace"/>
          </ExtensionPoint>
        </AllFormFactors>
        <DesktopFormFactor>
          <GetStarted>
            <Title resid="Start.Title"/>
            <Description resid="Start.Text"/>
            <LearnMoreUrl resid="Page.Url"/>
          </GetStarted>
          <FunctionFile resid="Page.Url"/>
          <ExtensionPoint xsi:type="PrimaryCommandSurface">
            <OfficeTab id="TabHome">
              <Group id="BloodFinance.Group">
                <Label resid="Group.Label"/>
                <Icon>${icons}</Icon>
                <Control xsi:type="Button" id="BloodFinance.Help">
                  <Label resid="Button.Label"/>
                  <Supertip>
                    <Title resid="Button.Label"/>
                    <Description resid="Button.Text"/>
                  </Supertip>
                  <Icon>${icons}</Icon>
                  <Action xsi:type="ShowTaskpane">
                    <SourceLocation resid="Page.Url"/>
                  </Action>
                </Control>
              </Group>
            </OfficeTab>
          </ExtensionPoint>
        </DesktopFormFactor>
      </Host>
    </Hosts>
    <Resources>
      <bt:Images>
        <bt:Image id="Icon.16" DefaultValue="${url("icon-16.png")}"/>
        <bt:Image id="Icon.32" DefaultValue="${url("icon-32.png")}"/>
        <bt:Image id="Icon.80" DefaultValue="${url("icon-80.png")}"/>
      </bt:Images>
      <bt:Urls>
        <bt:Url id="Script.Url" DefaultValue="${url("functions.js")}"/>
        <bt:Url id="Metadata.Url" DefaultValue="${url("functions.json")}"/>
        <bt:Url id="Page.Url" DefaultValue="${url("")}"/>
      </bt:Urls>
      <bt:ShortStrings>
        <bt:String id="Namespace" DefaultValue="${NAMESPACE}"/>
        <bt:String id="Start.Title" DefaultValue="blood-finance is ready"/>
        <bt:String id="Group.Label" DefaultValue="blood-finance"/>
        <bt:String id="Button.Label" DefaultValue="Finance help"/>
      </bt:ShortStrings>
      <bt:LongStrings>
        <bt:String id="Start.Text" DefaultValue="Type =FINANCE.EMI(1000000, 9, 12) into a cell."/>
        <bt:String id="Button.Text" DefaultValue="How to use the FINANCE functions."/>
      </bt:LongStrings>
    </Resources>
  </VersionOverrides>
</OfficeApp>
`;
}

/** A plain square icon: a dark red ground with three white bars that rise. */
export function icon(size) {
  const rows = [];
  for (let y = 0; y < size; y++) {
    const row = [0];
    for (let x = 0; x < size; x++) {
      const u = x / size;
      const v = y / size;
      const bar = v < 0.82 && ((u >= 0.18 && u < 0.34 && v >= 0.58) || (u >= 0.42 && u < 0.58 && v >= 0.4) || (u >= 0.66 && u < 0.82 && v >= 0.2));
      row.push(...(bar ? [255, 255, 255] : [139, 20, 32]));
    }
    rows.push(Buffer.from(row));
  }
  const crc = (data) => {
    let c = ~0;
    for (const byte of data) {
      c ^= byte;
      for (let k = 0; k < 8; k++) c = (c >>> 1) ^ (0xedb88320 & -(c & 1));
    }
    return (~c) >>> 0;
  };
  const chunk = (type, data) => {
    const body = Buffer.concat([Buffer.from(type), data]);
    const out = Buffer.alloc(body.length + 8);
    out.writeUInt32BE(data.length, 0);
    body.copy(out, 4);
    out.writeUInt32BE(crc(body), body.length + 4);
    return out;
  };
  const head = Buffer.alloc(13);
  head.writeUInt32BE(size, 0);
  head.writeUInt32BE(size, 4);
  head.set([8, 2, 0, 0, 0], 8);
  return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk("IHDR", head), chunk("IDAT", deflateSync(Buffer.concat(rows), { level: 9 })), chunk("IEND", Buffer.alloc(0))]);
}

export function excelFiles(list) {
  const folder = `${root}page/excel`;
  mkdirSync(folder, { recursive: true });
  const names = list.map((f) => excelName(f.name));
  if (new Set([...names, "STEPS", "LIST"]).size !== names.length + 2) throw new Error("two functions would have one name in Excel");
  const line = (f) => JSON.stringify(f.name) + ":" + JSON.stringify([f.group, f.asks, f.inputs.map((i) => {
    const one = [i.name, KIND[i.kind], i.required ? 1 : 0, about(i), choices(i)];
    if (i.columns) one.push(i.columns.map((c) => [c.name, KIND[c.kind]]));
    return one;
  })]);
  writeFileSync(`${folder}/table.js`, `// Made by connect/generate.mjs from the catalogue. Do not edit.\nself.BLOOD_FINANCE_TABLE = {\n${list.map(line).join(",\n")}\n};\n`);
  writeFileSync(`${folder}/functions.json`, `${JSON.stringify(metadata(list), null, 1)}\n`);
  writeFileSync(`${folder}/manifest.xml`, manifest());
  for (const size of [16, 32, 64, 80]) writeFileSync(`${folder}/icon-${size}.png`, icon(size));
  console.log(`excel: ${names.length} functions`);
}
