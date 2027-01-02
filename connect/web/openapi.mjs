// Makes the OpenAPI 3.1 document from the catalogue. It is run by connect/build.mjs, not by the Worker.

export const PUBLIC = "https://blood-finance.pranavdhabale.workers.dev";

const NUMBER = { type: ["string", "number"] };

const ONE_TEXT = {
  numbers: 'Or one text with blanks between the numbers, such as "100 112 125".',
  dated: 'Or one text such as "2026-04-10=-50000 2027-04-10=60000".',
  rows: "Or one text: rows with ; between them, cells with = between them, in the order of the columns.",
};

function sentence(about) {
  return about.replace(/^./, (first) => first.toUpperCase()).replace(/([^.?!])$/, "$1.");
}

/** What an input is in a JSON body. */
export function schemaOf(input) {
  let schema;
  switch (input.kind) {
    case "number":
    case "percent":
      schema = { ...NUMBER };
      break;
    case "whole":
      schema = { type: ["string", "integer"] };
      break;
    case "date":
      schema = { type: "string", format: "date" };
      break;
    case "yesno":
      schema = { type: ["boolean", "string"] };
      break;
    case "choice":
      schema = { type: "string", enum: input.choices.map((choice) => choice.name) };
      break;
    case "numbers":
      schema = { anyOf: [{ type: "array", items: NUMBER }, { type: "string" }] };
      break;
    case "dated": {
      const object = {
        type: "object",
        properties: { date: { type: "string", format: "date" }, amount: NUMBER },
        required: ["date", "amount"],
        additionalProperties: false,
      };
      const pair = { type: "array", prefixItems: [{ type: "string" }, NUMBER], minItems: 2, maxItems: 2 };
      schema = { anyOf: [{ type: "array", items: { anyOf: [object, pair] } }, { type: "string" }] };
      break;
    }
    case "rows": {
      const object = objectOf(input.columns);
      schema = { anyOf: [{ type: "array", items: { anyOf: [object, { type: "array" }] } }, { type: "string" }] };
      break;
    }
    default: // text, round
      schema = { type: "string" };
  }
  schema.description = describe(input);
  if (input.default !== undefined) schema.default = input.default;
  return schema;
}

function describe(input) {
  const parts = [sentence(input.about)];
  if (input.choices) {
    parts.push(input.choices.map((c) => (c.about ? `${c.name}: ${c.about}` : c.name)).join("; ") + ".");
  }
  if (input.kind === "percent") parts.push("9 means 9%.");
  if (input.kind === "rows") parts.push(`Columns: ${input.columns.map((column) => column.name).join(", ")}.`);
  if (ONE_TEXT[input.kind]) parts.push(ONE_TEXT[input.kind]);
  return parts.join(" ");
}

function objectOf(inputs) {
  const required = inputs.filter((input) => input.required).map((input) => input.name);
  return {
    type: "object",
    properties: Object.fromEntries(inputs.map((input) => [input.name, schemaOf(input)])),
    ...(required.length ? { required } : {}),
    additionalProperties: false,
  };
}

/** What an input is in a web address: always one text. */
function parameterOf(input, example) {
  const schema = { type: "string" };
  if (input.kind === "choice") schema.enum = input.choices.map((choice) => choice.name);
  if (input.default !== undefined) schema.default = input.default;
  const parameter = {
    name: input.name,
    in: "query",
    required: input.required,
    description: describe(input),
    schema,
  };
  if (example !== undefined) parameter.example = example;
  return parameter;
}

const COMMON = [
  { $ref: "#/components/parameters/show" },
  { $ref: "#/components/parameters/as" },
  { $ref: "#/components/parameters/link" },
  { $ref: "#/components/parameters/style" },
];

const answers = {
  200: { $ref: "#/components/responses/Result" },
  400: { $ref: "#/components/responses/Refused" },
};

export function openapi(version, functions) {
  const paths = {
    "/api": {
      get: {
        operationId: "catalog",
        summary: "Which functions are there?",
        responses: {
          200: { description: "The catalogue", content: { "application/json": { schema: { type: "object" } } } },
        },
      },
    },
  };
  for (const f of functions) {
    const common = { tags: [f.group], summary: f.asks, description: `Gives ${f.gives}.` };
    paths[`/api/${f.name}`] = {
      get: {
        operationId: `${f.name}_get`,
        ...common,
        parameters: [...f.inputs.map((input) => parameterOf(input, f.example[input.name])), ...COMMON],
        responses: answers,
      },
      post: {
        operationId: f.name,
        ...common,
        parameters: COMMON,
        requestBody: {
          required: true,
          content: { "application/json": { schema: objectOf(f.inputs), example: f.example } },
        },
        responses: { ...answers, 413: { $ref: "#/components/responses/TooLarge" } },
      },
    };
  }
  const refusal = { "application/json": { schema: { $ref: "#/components/schemas/Refusal" } } };
  return {
    openapi: "3.1.0",
    info: {
      title: "blood-finance",
      version,
      description:
        "Finance that shows its work. The numbers that you send leave your computer. Nothing is stored or logged by " +
        "this service. Numbers travel as text. It is a calculator and not advice.",
      license: { name: "Apache 2.0", identifier: "Apache-2.0" },
    },
    servers: [{ url: PUBLIC }],
    security: [],
    tags: [...new Set(functions.map((f) => f.group))].map((name) => ({ name })),
    paths,
    components: {
      parameters: {
        show: {
          name: "show",
          in: "query",
          required: false,
          description: "answer: the number, or the result as data when there is no single number. steps: the working as text, too. full: every step as data, too.",
          schema: { type: "string", enum: ["answer", "steps", "full"], default: "answer" },
        },
        as: {
          name: "as",
          in: "query",
          required: false,
          description: "text: plain text in place of JSON, with show=answer and show=steps.",
          schema: { type: "string", enum: ["json", "text"], default: "json" },
        },
        link: {
          name: "link",
          in: "query",
          required: false,
          description: "no: without the link to a page with the working. An address puts your own page there.",
          schema: { type: "string", default: "yes" },
        },
        style: {
          name: "style",
          in: "query",
          required: false,
          description: "How numbers look in the text: indian 10,00,000.50, international 1,000,000.50, european 1.000.000,50, spaced 1 000 000,50, swiss 1'000'000.50, plain 1000000.50.",
          schema: { type: "string", enum: ["indian", "international", "european", "spaced", "swiss", "plain"], default: "indian" },
        },
      },
      schemas: {
        Result: {
          type: "object",
          required: ["ok", "do", "value"],
          properties: {
            ok: { const: true },
            do: { type: "string" },
            value: { type: ["string", "null"], description: "The one number that the question asks for." },
            text: { type: "string", description: "With show=steps and show=full. What a person reads first: a table or a working." },
            steps: { type: ["string", "null"], description: "The working, when text is a table." },
            answer: { description: "With show=full, and when there is no single number. Everything, as data. Numbers in it are text." },
            link: { type: "string", description: "With show=steps and show=full. Opens this working on a page. The numbers stand behind #, which a browser sends to nobody." },
          },
        },
        Refusal: {
          type: "object",
          required: ["ok", "error"],
          properties: {
            ok: { const: false },
            do: { type: "string" },
            error: { type: "string", description: "The reason in words." },
            input: { type: "string", description: "The input at fault, when one is." },
          },
        },
      },
      responses: {
        Result: {
          description: "Worked out. With as=text the reply is plain text.",
          content: {
            "application/json": { schema: { $ref: "#/components/schemas/Result" } },
            "text/plain": { schema: { type: "string" } },
          },
        },
        Refused: {
          description: "Refused, with the reason. With as=text the reason is plain text.",
          content: { ...refusal, "text/plain": { schema: { type: "string" } } },
        },
        TooLarge: { description: "The request is too large.", content: refusal },
      },
    },
  };
}
