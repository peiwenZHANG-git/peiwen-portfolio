import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { bodyFont, handFont } from "../../about/fonts";
import shell from "../shell.module.css";
import { SiteHeader } from "@/components/site-header";
import { L } from "@/components/lang";
import styles from "./linked-data-llms.module.css";

/* Added 2026-12-16 from the team's final slides, report and .owl (Foundations of Knowledge
   Graph, M2 HCI, team of 3). Same structure and styles as the Chess page; plain headings,
   no section numbers. Figures are the team's own slides, cropped. Peiwen's parts: Q1
   (UniProt) and Project 2 (the ontology). "What I learned" is Claude's draft for her to
   change. Chinese: Claude's draft, for Peiwen to review. */

const A = "/assets/projects/linked-data-llms";

export const metadata: Metadata = {
  title: "Linked Data and LLMs · Peiwen Zhang",
  description: "A knowledge-graph course project comparing ChatGPT alone, Linked Data (SPARQL) alone and a hybrid on complex questions, plus an OWL ontology of the exam regulation.",
};

function Figure({ name, width, height, alt, children }: { name: string; width: number; height: number; alt: string; children?: ReactNode }) {
  return <figure className={styles.figure}>
    <a href={`${A}/${name}.webp`} aria-label={`Open full-size image: ${alt}`}>
      <Image src={`${A}/${name}.webp`} width={width} height={height} alt={alt} sizes="(max-width: 700px) 92vw, (max-width: 1100px) 70vw, 880px" />
    </a>
    {children && <figcaption>{children}</figcaption>}
  </figure>;
}

export default function LinkedDataLlmsPage() {
  return <div className={`${shell.shell} ${handFont.variable} ${bodyFont.variable} ${styles.root}`} tabIndex={-1}>
    <a className={shell.skipLink} href="#ld-content"><L en="Skip to case study" zh="跳到项目正文" /></a>
    <SiteHeader current="projects" />
    <main id="ld-content" className={styles.main} tabIndex={-1}>
      <Link className={styles.back} href="/projects"><L en="← Back to the attic" zh="← 回到阁楼" /></Link>
      <header className={styles.hero}>
        <div>
          <p className={styles.eyebrow}><L en="Knowledge graphs · 2026 · SPARQL / OWL" zh="知识图谱 · 2026 · SPARQL / OWL" /></p>
          <h1><L en="Linked Data and LLMs" zh="Linked Data 与大模型" /></h1>
          <p className={styles.lead}><L en="When a question is hard, how do ChatGPT alone, Linked Data alone and a mix of the two compare on correctness, completeness and evidence?"
            zh="遇到复杂的问题时，只用 ChatGPT、只用 Linked Data、两者结合，在正确性、完整性和证据上各有什么差别？" /></p>
          <p><L en="We answered three questions with all three methods on public knowledge graphs (UniProt, Wikidata, the Nobel Prize dataset), and built a small OWL ontology of our exam regulation in Protégé."
            zh="我们在公开的知识图谱（UniProt、Wikidata、诺贝尔奖数据集）上，用三种方法分别回答了三个问题，并在 Protégé 里为考试规则搭了一个小型 OWL 本体。" /></p>
          <p className={styles.heroMeta}><L en="Université Paris-Saclay · M2 HCI · Foundations of Knowledge Graph · Dec 2026 · Team of 3, with Maria Boussenah and Moizza Azhar"
            zh="巴黎-萨克雷大学 · HCI 硕士二年级 · 知识图谱基础 · 2026 年 12 月 · 3 人团队，与 Maria Boussenah、Moizza Azhar 合作" /></p>
          <p className={styles.role}><L en={<><strong>My part</strong> Question 1 on UniProt (SPARQL query and the hybrid check) · Project 2, the exam-regulation ontology in Protégé, presented as a live demo</>}
            zh={<><strong>我的部分</strong> 问题 1：UniProt 蛋白质查询（SPARQL 查询和混合方法的核对）· 项目 2：在 Protégé 里做考试规则本体，并现场演示</>} /></p>
          <a className={styles.jump} href="#q1"><L en="Start with my question ↓" zh="从我负责的问题开始看 ↓" /></a>
        </div>
        <Figure name="q1-hybrid" width={1332} height={607} alt="Slide: ChatGPT proposes, UniProt verifies. Of 8 shortlisted genes, 7 are supported for signal transduction and 1 (GRIN2B) for both conditions"><L en="Question 1: ChatGPT suggested the candidates, UniProt checked them." zh="问题 1：ChatGPT 提出候选，UniProt 来核对。" /></Figure>
      </header>

      <section className={styles.overview} aria-labelledby="overview-title">
        <h2 id="overview-title"><L en="At a glance" zh="项目概览" /></h2>
        <dl className={styles.facts}>
          <div><dt><L en="Question" zh="问题" /></dt><dd><L en="Can an LLM be trusted on a complex factual question, and does structured data make its answer better?" zh="复杂的事实性问题，能不能信大模型？结构化数据能不能让它答得更好？" /></dd></div>
          <div><dt><L en="Method" zh="方法" /></dt><dd><L en="The same question answered three ways: ChatGPT without web search, SPARQL on Linked Data, and a hybrid where one checks or feeds the other." zh="同一个问题用三种方式回答：不联网的 ChatGPT、在 Linked Data 上写 SPARQL，以及让两者互相核对或互相喂数据的混合方法。" /></dd></div>
          <div><dt><L en="Finding" zh="结论" /></dt><dd><L en="Use Linked Data to retrieve and validate facts, and the LLM to interpret and explain them. Even then, the LLM's answer still needs checking." zh="用 Linked Data 查找和核实事实，用大模型来解读和解释。即便如此，大模型的回答仍然需要核对。" /></dd></div>
        </dl>
      </section>

      <div className={styles.layout}>
        <aside className={styles.contents}><nav aria-label="Case study chapters"><p className={styles.eyebrow}><L en="Inside the project" zh="项目目录" /></p><a href="#q1"><L en="Question 1: proteins" zh="问题 1：蛋白质" /></a><a href="#q2"><L en="Questions 2 and 3" zh="问题 2 和 3" /></a><a href="#ontology"><L en="The exam ontology" zh="考试规则本体" /></a><a href="#learned"><L en="What I learned" zh="我学到了什么" /></a><a href="#scope"><L en="Scope" zh="项目范围" /></a></nav></aside>
        <article className={styles.story} aria-label="Linked Data and LLMs case study">
          <section id="q1"><p className={styles.eyebrow}><L en="My part · UniProt" zh="我的部分 · UniProt" /></p><h2><L en="Question 1: proteins and pyramidal neurons" zh="问题 1：蛋白质与锥体神经元" /></h2>
            <p><L en="The lecture's question, from Tim Berners-Lee's 2009 TED talk: which human proteins are involved in signal transduction and related to pyramidal neurons? I wrote the SPARQL query on UniProt: human (taxon 9606), classified under signal transduction (GO:0007165 or any sub-term), with a tissue-specificity note that mentions “pyramidal”."
              zh="这是课上给的问题，来自 Tim Berners-Lee 2009 年的 TED 演讲：哪些人类蛋白质参与信号转导，又和锥体神经元有关？我在 UniProt 上写了 SPARQL 查询：物种是人（taxon 9606），归在信号转导下（GO:0007165 或它的任何子类），并且组织特异性注释里提到 “pyramidal”。" /></p>
            <Figure name="q1-query" width={1287} height={613} alt="Slide: the SPARQL query on UniProt with its three conditions: human proteins, signal transduction, pyramidal neurons" />
            <div className={styles.stats}>
              <div><strong>4</strong><L en="human proteins with the direct GO term" zh="个人类蛋白质（只算直接的 GO 词条）" /></div>
              <div><strong>10</strong><L en="human proteins once GO sub-terms are included" zh="个人类蛋白质（算上 GO 子类）" /></div>
              <div><strong>68</strong><L en="proteins with sub-terms, all species" zh="个蛋白质（算上子类、不限物种）" /></div>
            </div>
            <p><L en="The count depends on how the question is written into the query, especially the GO hierarchy and the species. Then the hybrid: ChatGPT suggested about 20 proteins, and I checked a shortlist of 8 against UniProt. 7 were supported for signal transduction, but only 1 (GRIN2B) for both conditions."
              zh="答案的数量取决于问题怎么写进查询，尤其是 GO 的层级和物种限制。然后是混合方法：ChatGPT 给了大约 20 个蛋白质，我挑出 8 个候选拿到 UniProt 上核对。8 个里有 7 个符合信号转导，但两个条件都符合的只有 1 个（GRIN2B）。" /></p>
            <p className={styles.small}><L en="A missing annotation does not prove a protein is irrelevant; it only means UniProt does not record it." zh="缺少注释并不能证明这个蛋白质无关，只说明 UniProt 里没有记录。" /></p>
          </section>

          <section id="q2"><p className={styles.eyebrow}><L en="Teammates' parts" zh="队友负责的部分" /></p><h2><L en="Questions 2 and 3: Nobel laureates and evidence" zh="问题 2 和 3：诺贝尔奖得主与证据" /></h2>
            <div className={styles.team}><p><L en="Built by Maria and Moizza; summarised here so the comparison is complete." zh="这部分由 Maria 和 Moizza 完成，这里简要介绍，让对比完整。" /></p></div>
            <p><L en="Question 2 asked which cities in present-day France are the birthplace of at least two Nobel laureates. Paris was first undercounted (15, then 27) because arrondissements are not directly “in” Paris; walking up the administrative levels gave 29, and checking against the official Nobel dataset fixed one wrong birthplace. The final answer: Paris, Carcassonne and Boulogne-Billancourt, 33 laureates."
              zh="问题 2 问的是：当今法国哪些城市是至少两位诺贝尔奖得主的出生地？巴黎一开始被少算了（15，后来 27），因为各个区在数据里并不直接属于巴黎；沿着行政层级往上找之后变成 29，再和官方诺贝尔数据集交叉核对，修正了一条错误的出生地。最终答案：巴黎、卡尔卡松和布洛涅-比扬古，共 33 位得主。" /></p>
            <Figure name="q2-comparison" width={1331} height={632} alt="Slide: method comparison for Question 2. ChatGPT alone 33.3% recall, corrected SPARQL 100%, original hybrid 90.9%, improved hybrid 100%"><L en="ChatGPT alone found 11 of the 33 laureates; with corrected data the hybrid found all 33." zh="只用 ChatGPT 找到了 33 位里的 11 位；数据修正后，混合方法找全了 33 位。" /></Figure>
            <p><L en="Question 3 used CONSTRUCT to pull the RDF triples behind each answer and asked ChatGPT to explain them. It named all 33 laureates correctly but still wrote an inconsistent heading (“Paris: 16”), so even a grounded answer needs checking."
              zh="问题 3 用 CONSTRUCT 取出每个答案背后的 RDF 三元组，再让 ChatGPT 来解释。它正确列出了全部 33 位得主，但小标题还是写错了（“巴黎：16 位”）。所以即使有正确的证据，大模型的回答也要核对。" /></p>
          </section>

          <section id="ontology"><p className={styles.eyebrow}><L en="My part · Project 2" zh="我的部分 · 项目 2" /></p><h2><L en="The exam regulation as an OWL ontology" zh="把考试规则做成 OWL 本体" /></h2>
            <p><L en="I modelled our master's exam regulation in Protégé: who counts as a candidate and a student, courses and the Module Liberté, exam rounds and results. The rules became class definitions, for example: a Student is an admissible candidate who is registered at Paris-Saclay, has a study inspector and has paid the fees; a passing result is one with a grade of at least 10; a student follows at most one Module Liberté."
              zh="我在 Protégé 里为硕士的考试规则建了模：谁算候选人、谁算学生，课程和 Module Liberté，考试轮次和成绩。规则变成了类的定义，例如：学生 = 可录取的候选人，且在巴黎-萨克雷注册、有学业督导、已交学费；及格成绩 = 分数不低于 10 分；一个学生最多选一门 Module Liberté。" /></p>
            <Figure name="ontology" width={1332} height={556} alt="Slide: the ontology's atomic concepts and roles, and its complex concepts such as Student, Examination and Passing result" />
            <p><L en="In the live demo, the HermiT reasoner did the classifying. Pierre, with every condition asserted, was inferred to be a Student; Luc, who had not paid the fees, stayed only an admissible candidate; a final grade of 14 was inferred to be a passing result. The ontology has no unsatisfiable classes."
              zh="现场演示时，由 HermiT 推理机来分类。Pierre 的所有条件都写明了，被推断为学生；Luc 没交学费，只被推断为可录取的候选人；期末 14 分被推断为及格成绩。整个本体没有不可满足的类。" /></p>
            <Figure name="reasoner" width={1331} height={572} alt="Slide: what we assert for Pierre, Luc, Pierre's final result and a mandatory course, and what HermiT infers"><L en="Open-world assumption: a fact that is missing is unknown, not false." zh="开放世界假设：没写的事实是“未知”，不是“假”。" /></Figure>
          </section>

          <section id="learned"><p className={styles.eyebrow}><L en="Reflection" zh="反思" /></p><h2><L en="What I learned" zh="我学到了什么" /></h2>
            <p><L en="An LLM's answer is a starting point, not a source. In my question ChatGPT's candidates all sounded plausible, yet UniProt supported only one of eight for both conditions. I now see the two as a team: structured data finds and checks the facts, and the LLM explains them. Building the ontology also showed me how much a precise definition can do: once “student” was defined exactly, the reasoner sorted the people for us."
              zh="大模型的回答是起点，不是出处。在我负责的问题里，ChatGPT 给的候选听起来都很合理，但两个条件都能被 UniProt 证实的，8 个里只有 1 个。现在我把两者看成搭档：结构化数据负责查找和核实事实，大模型负责解释。做本体也让我体会到，一个精确的定义能做多少事：把“学生”定义清楚之后，推理机就替我们把人分好了类。" /></p>
          </section>

          <section id="scope"><p className={styles.eyebrow}><L en="Scope" zh="范围" /></p><h2><L en="Scope" zh="项目范围" /></h2>
            <div className={styles.scope}><p><L en="A course project for Foundations of Knowledge Graph (M2 HCI, Université Paris-Saclay), by a team of three, presented on 14 December 2026. The results are measured against our own reconciled reference, on three questions; they show how the methods behave, not a general benchmark."
              zh="这是巴黎-萨克雷大学 HCI 硕士二年级“知识图谱基础”课的课程项目，由三人团队完成，于 2026 年 12 月 14 日汇报。结果是对照我们自己核对过的参考答案、在三个问题上得出的，用来说明几种方法的表现，不是通用的评测。" /></p></div>
          </section>
        </article>
      </div>
      <footer className={styles.footer}><Link href="/projects"><L en="← Back to projects" zh="← 回到项目" /></Link><a href="#ld-content"><L en="Back to top ↑" zh="回到顶部 ↑" /></a><p><L en="Linked Data and LLMs · Foundations of Knowledge Graph · 2026 · with Maria Boussenah and Moizza Azhar" zh="Linked Data 与大模型 · 知识图谱基础 · 2026 · 与 Maria Boussenah、Moizza Azhar 合作" /></p></footer>
    </main>
  </div>;
}
