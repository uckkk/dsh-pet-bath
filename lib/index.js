import { defineTool } from "@deepseek-ai/dsh-tools";

const name = "宠物洗澡频率";
const inject = ["tools"];

async function apply(ctx, _config) {
  ctx.tools.register(defineTool({
    name: "pet_bath",
    description: "宠物洗澡频率：按参数返回明确建议。",
    parameters: {"type":{"type":"string","description":"宠物：狗(短毛)/狗(长毛)/狗(皮肤敏感)/猫/兔子，默认狗"}},
    output: { schema: { type: "object", additionalProperties: false, properties: { output: { type: "json" } } }, render: (_a, v) => [{ type: "text", text: typeof v.output === "string" ? v.output : JSON.stringify(v.output, null, 2) }] },
    execute: async (args) => ((a) => {
  const type = a.type || "狗";
  const t = { "狗(短毛)": "每月1次", "狗(长毛)": "每2-3周1次", "狗(皮肤敏感)": "遵医嘱，可用干洗粉", "猫": "一般无需水洗，必要时每年1-2次", "兔子": "基本不水洗（应激大）" }[type] || "每月1次";
  return { output: { pet: type, frequency: t, note: "洗澡频率：狗每月1次足够（过度洗伤皮脂膜）、猫会自洁基本不用洗。用宠物专用香波，水温38°C左右。" } };
})(args),
  }));
}

export { apply, inject, name };
