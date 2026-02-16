import OpenAI from "openai";

// the newest OpenAI model is "gpt-5.1" which was released August 7, 2025
const openai = new OpenAI({
  apiKey: process.env.AI_INTEGRATIONS_OPENAI_API_KEY,
  baseURL: process.env.AI_INTEGRATIONS_OPENAI_BASE_URL,
});

export async function generateBusinessReport(idea: string, depth: "short" | "detailed"): Promise<any> {
  try {
    const prompt = `
      报告需严格按照以下结构和内容执行：

      创意类型判定与市场现状
      -首先明确判定该创意属于「产品型」（实物产品或虚拟产品）还是「技能服务型」。

      基于上述分类，整合呈现2025-2026年最新的相关市场数据，内容应涵盖：
      1. 目标精准人群的规模预估及行业年增长率。
      2. 在目标平台（包括但不限于小红书）上，相关创意的内容热度、关键词搜索量及现有同类项目的变现案例数据。
      3. 当前市场的竞争格局分析，识别是否存在可切入的细分空白市场。
      4. 该类创意在目标平台用户中的反馈偏好分析（例如，用户是否更看重性价比、个性化或情感价值）。

      优点亮点
      - 结合市场调研数据和“小而美”创业模型的评估维度，提炼并阐述该创意的核心优势。
      - 重点突出该创意如何契合轻创业用户的需求，例如：启动门槛低、易于上手、与平台用户需求高度匹配、变现路径清晰直接等。

      潜在风险
      客观分析该创意可能面临的各类风险，具体包括：
      1. 市场竞争风险：分析目标平台上同类项目的竞争激烈程度。
      2. 运营风险：评估目标平台的内容审核规则、引流限制，或产品/服务在交付过程中可能遇到的难点。
      3. 成本风险：识别是否存在容易被忽略的隐藏成本，或成本超支的可能性。
      4. 可持续性风险：判断该创意是依赖短期流量红利，还是具备长期稳定盈利的潜力。

      落地成本
      详细估算启动该项目最小可行性验证单元所需的资金成本。
      提供具体的成本明细和金额区间（例如：“一次性投入：500-1200元；月度运营成本：200-500元”），并简要说明各项成本的用途。
      成本项需分类列出：
      - 一次性投入成本：如必要的硬件/物料采购、虚拟产品制作工具、基础搭建费用等。
      - 月度运营成本：如引流推广费用、消耗性物料成本、平台相关手续费等。
      同时预估从启动到实现第一笔收入所需的时间成本。

      下一步执行建议
      提供分阶段的、具体可执行的MVP（最小可行产品）落地步骤：
      - 第一阶段（第1-7天）：聚焦于最小验证单元的测试，例如发布测试内容、进行小范围用户访谈。
      - 第二阶段（第8-30天）：启动最小规模的运营，例如制作少量产品样品、推出限量的试运营服务，以获取首批真实用户的使用反馈。
      - 第三阶段（第31-90天）：基于前期收集的用户反馈，对产品或服务进行优化迭代，并逐步放大引流和运营规模。

      小而美产品评分
      对该创意给出一个0-10分的综合评分。
      评分需基于以下五个维度，每个维度满分2分：
      1. 定位精准度（0-2分）
      2. 运营轻盈度（0-2分）
      3. 盈利可持续性（0-2分）
      4. 目标平台（以小红书为主）适配度（0-2分）
      5. 个人启动门槛（0-2分）
      必须附上详细的评分说明，清晰解释每个维度的得分原因。

      整体要求：
      - 所有分析必须基于2025-2026年的最新市场数据和趋势，尤其要确保小红书平台相关数据的时效性。
      - 语言风格需贴合用户的阅读习惯，做到通俗易懂，避免使用过于晦涩的专业术语，同时保持分析论证的严谨性。
      - 报告总体字数需控制在1000字左右。
      - 所有数据引用和分析结论必须真实合理。

      请以JSON格式输出，包含以下键：type_determination, market_analysis, highlights, risks, costs, next_steps, score_total, score_details (对象包含五个维度及说明)。
    `;

    const response = await openai.chat.completions.create({
      model: "gpt-5.1",
      messages: [
        { role: "system", content: "You are a helpful business analyst assistant. Output JSON only." },
        { role: "user", content: prompt }
      ],
      response_format: { type: "json_object" },
    });

    const content = response.choices[0].message.content;
    if (!content) throw new Error("No content generated");

    return JSON.parse(content);
  } catch (error) {
    console.error("AI Generation Error:", error);
    throw new Error("Failed to generate report");
  }
}
