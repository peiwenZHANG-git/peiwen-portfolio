import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { bodyFont, handFont } from "../../about/fonts";
import shell from "../shell.module.css";
import { SiteHeader } from "@/components/site-header";
import { L } from "@/components/lang";
import styles from "./code-island.module.css";

/* Added 2026-12-16 from the course Game Summary, final presentation and gameplay video
   (Serious Game, M2 HCI, team Green Fingers). Same structure and styles as the Chess page.
   Headings are plain labels with no section numbers (teacher feedback, 2026-12-09).
   Chinese: Claude's draft, for Peiwen to review. */

const A = "/assets/projects/code-island";

export const metadata: Metadata = {
  title: "Code Island · Peiwen Zhang",
  description: "A Unity serious game that teaches children aged 8–12 the basics of Python: they help the islanders by building small programs from blocks.",
};

function Figure({ name, width, height, alt, children }: { name: string; width: number; height: number; alt: string; children?: ReactNode }) {
  return <figure className={styles.figure}>
    <a href={`${A}/${name}.webp`} aria-label={`Open full-size image: ${alt}`}>
      <Image src={`${A}/${name}.webp`} width={width} height={height} alt={alt} sizes="(max-width: 700px) 92vw, (max-width: 1100px) 60vw, 640px" />
    </a>
    {children && <figcaption>{children}</figcaption>}
  </figure>;
}

export default function CodeIslandPage() {
  return <div className={`${shell.shell} ${handFont.variable} ${bodyFont.variable} ${styles.root}`} tabIndex={-1}>
    <a className={shell.skipLink} href="#code-island-content"><L en="Skip to case study" zh="跳到项目正文" /></a>
    <SiteHeader current="projects" />
    <main id="code-island-content" className={styles.main} tabIndex={-1}>
      <Link className={styles.back} href="/projects"><L en="← Back to the attic" zh="← 回到阁楼" /></Link>
      <header className={styles.hero}>
        <div>
          <p className={styles.eyebrow}><L en="Serious game · 2026 · Unity" zh="严肃游戏 · 2026 · Unity" /></p>
          <h1>Code Island</h1>
          <p className={styles.lead}><L en="A small Unity game that teaches children aged 8–12 the basics of Python. You play Fox, and you help the islanders by building little programs from blocks."
            zh="一款用 Unity 做的小游戏，教 8–12 岁的孩子 Python 入门。玩家是狐狸 Fox，用积木拼出小程序，帮岛上的邻居们干活。" /></p>
          <p><L en="Over three levels the player meets loops, conditions and functions. Code is the tool that gets the job done, not a lesson in itself."
            zh="三个关卡里，玩家依次学到循环、条件和函数。代码是把事情做成的工具，而不是一堂课。" /></p>
          <p className={styles.heroMeta}><L en="Université Paris-Saclay · M2 HCI · Serious Game · 2026 · Team Green Fingers, with Sharon Awanbor"
            zh="巴黎-萨克雷大学 · HCI 硕士二年级 · 严肃游戏 · 2026 · Green Fingers 小组，与 Sharon Awanbor 合作" /></p>
          <p className={styles.role}><L en={<><strong>My part</strong> Levels 1 and 3 in Unity · story and gameplay design (together with Sharon, who built Level 2 and did the art)</>}
            zh={<><strong>我的部分</strong> 用 Unity 做第 1、3 关 · 和 Sharon 一起设计故事和玩法（第 2 关和美术由 Sharon 完成）</>} /></p>
          <a className={styles.jump} href="#task"><L en="See how a task works ↓" zh="看一个任务怎么玩 ↓" /></a>
        </div>
        <figure className={styles.heroDemo}>
          <video controls preload="metadata" playsInline poster={`${A}/video-poster.webp`} aria-label="Watch the 96-second Code Island gameplay video">
            <source src={`${A}/resources/code-island-gameplay.mp4`} type="video/mp4" />
            Your browser does not support embedded video. <a href={`${A}/resources/code-island-gameplay.mp4`}>Open the video</a>.
          </video>
          <figcaption><span><L en="Watch the gameplay · 1:36 · with sound" zh="观看游戏录屏 · 1:36 · 有声音" /></span><L en="All three levels and the ending, recorded from the playable Unity build."
            zh="三个关卡和结尾，全部录自可运行的 Unity 版本。" /></figcaption>
        </figure>
      </header>

      <section className={styles.overview} aria-labelledby="overview-title">
        <h2 id="overview-title"><L en="At a glance" zh="项目概览" /></h2>
        <dl className={styles.facts}>
          <div><dt><L en="Challenge" zh="挑战" /></dt><dd><L en="Teach programming ideas to children with no coding background, without turning the game into a lecture." zh="给没有编程基础的孩子讲编程概念，但不能把游戏做成一堂课。" /></dd></div>
          <div><dt><L en="Approach" zh="方法" /></dt><dd><L en="A cosy island where neighbours write letters asking for help. Each task allows only a few blocks, so the new idea becomes the natural answer." zh="一座温馨的小岛，邻居写信请你帮忙。每个任务只给很少的积木，让新概念自然成为最好的解法。" /></dd></div>
          <div><dt><L en="Outcome" zh="成果" /></dt><dd><L en="A game that is fully playable from the title screen to the ending, delivered as a Unity project with a gameplay video." zh="一款从标题页到结尾都能完整玩通的游戏，交付了 Unity 项目和游戏录屏。" /></dd></div>
        </dl>
      </section>

      <div className={styles.layout}>
        <aside className={styles.contents}><nav aria-label="Case study chapters"><p className={styles.eyebrow}><L en="Inside the game" zh="游戏目录" /></p><a href="#task"><L en="How a task works" zh="一个任务怎么玩" /></a><a href="#levels"><L en="The three levels" zh="三个关卡" /></a><a href="#feedback"><L en="Feedback when it fails" zh="失败时的反馈" /></a><a href="#changes"><L en="What changed after feedback" zh="根据反馈做的修改" /></a><a href="#learned"><L en="What I learned" zh="我学到了什么" /></a><a href="#scope"><L en="Scope" zh="项目范围" /></a></nav></aside>
        <article className={styles.story} aria-label="Code Island serious game case study">
          <section id="task"><p className={styles.eyebrow}><L en="The core loop" zh="核心循环" /></p><h2><L en="How a task works" zh="一个任务怎么玩" /></h2>
            <p><L en="Every task follows the same loop, so the player always knows what to do next." zh="每个任务都走同一个循环，玩家始终知道下一步该做什么。" /></p>
            <ol className={styles.loop}>
              <li><strong><L en="Request letter" zh="求助信" /></strong><L en="A neighbour asks Fox for help." zh="一位邻居请 Fox 帮忙。" /></li>
              <li><strong><L en="Build" zh="拼积木" /></strong><L en="Click or drag blocks into the program. A counter shows how many are left, e.g. 3 / 4." zh="点击或拖动积木放进程序区，计数器显示还剩几块，例如 3 / 4。" /></li>
              <li><strong><L en="Run" zh="运行" /></strong><L en="Fox follows the program step by step." zh="Fox 一步一步执行程序。" /></li>
              <li><strong><L en="Success" zh="成功" /></strong><L en="The flowers bloom, or the apples go into the basket." zh="花开了，或者苹果进了篮子。" /></li>
              <li><strong><L en="Thank-you letter" zh="感谢信" /></strong><L en="It brings a new block as a gift and announces the next task." zh="信里附上一块新积木作为礼物，并预告下一个任务。" /></li>
            </ol>
            <Figure name="gift-repeat" width={1600} height={777} alt="Mimi's thank-you letter after Task 1 gives the repeat block as a gift: 5 flowers now, only 3 blocks"><L en="New blocks start grey and locked; a thank-you letter hands each one over as a gift." zh="新积木一开始是灰色、锁住的，由感谢信作为礼物送给玩家。" /></Figure>
          </section>

          <section id="levels"><p className={styles.eyebrow}><L en="Levels" zh="关卡" /></p><h2><L en="The three levels" zh="三个关卡" /></h2>
            <div className={styles.levels}>
              <div className={styles.level}><Figure name="level1-repeat" width={1600} height={777} alt="Level 1, Task 2: Fox waters a row of five flowers with the program repeat 5, move, water; the loop counter reads Loop 4 / 5" /><div><p className={styles.storyTag}><L en="Level 1 · Loops (repeat)" zh="第 1 关 · 循环（repeat）" /></p><h3><L en="Five flowers, only three blocks" zh="5 朵花，只有 3 块积木" /></h3><p><L en="Writing water() five times does not fit in the block limit, so repeat 5, move, water becomes the natural answer. A loop counter (Loop 2 / 5) shows the loop at work." zh="water() 写五遍放不进积木上限，所以 repeat 5、move、water 就成了自然的解法。循环计数器（Loop 2 / 5）让人看到循环在工作。" /></p><p className={styles.small}><L en="I built this level." zh="这一关由我完成。" /></p></div></div>
              <div className={`${styles.level} ${styles.reverse}`}><div><p className={styles.storyTag}><L en="Level 2 · Conditions (if)" zh="第 2 关 · 条件（if）" /></p><h3><L en="Pick only the ripe apples" zh="只摘熟了的苹果" /></h3><p><L en="Different apples are ripe each time, so the program has to check every tree. A “Ripe? No…” bubble shows the condition being tested." zh="每次熟的苹果都不一样，所以程序必须检查每一棵树。“Ripe? No…”的气泡显示条件正在被判断。" /></p><p className={styles.small}><L en="Built by Sharon." zh="这一关由 Sharon 完成。" /></p></div><Figure name="level2-if" width={1600} height={777} alt="Level 2 in the orchard: the program repeat 6, move, if ripe, pick; Fox checks a tree and a bubble says Ripe? No" /></div>
              <div className={styles.level}><Figure name="level3-gates" width={1600} height={777} alt="Level 3: a long fence with gates built by calling build_fence(n) several times with move() between the calls" /><div><p className={styles.storyTag}><L en="Level 3 · Functions" zh="第 3 关 · 函数" /></p><h3><L en="Write the recipe once, use it again" zh="配方写一次，反复使用" /></h3><p><L en="The player first writes build_fence as a recipe (repeat, move, post), then gets it back as their own block, build_fence(n), and calls it several times to build a fence with gates." zh="玩家先把 build_fence 写成一份“配方”（repeat、move、post），然后它变成玩家自己的积木 build_fence(n)，用它调用几次，就建出一道带门的篱笆。" /></p><p className={styles.small}><L en="I built this level." zh="这一关由我完成。" /></p></div></div>
            </div>
          </section>

          <section id="feedback"><p className={styles.eyebrow}><L en="Failure design" zh="失败设计" /></p><h2><L en="Feedback when it fails" zh="失败时的反馈" /></h2>
            <p><L en="There are no lives and no punishment. A wrong run is just another try, and the game says exactly what went wrong." zh="没有生命值，也没有惩罚。跑错一次只是再试一次，游戏会具体说明哪里出了错。" /></p>
            <div className={styles.banners}>
              <Figure name="banner-water" width={680} height={170} alt="Red banner: Only 2 of 5 flowers got water!"><L en="Watering only some flowers says how many got water, and Fox shakes his head." zh="只浇了部分花时，横幅会说有几朵浇到了，Fox 还会摇头。" /></Figure>
              <Figure name="banner-splash" width={630} height={144} alt="Red banner: Splash! The fox walked off the island!"><L en="Walking past the last tile makes Fox fall into the water." zh="走过最后一格，Fox 会掉进水里。" /></Figure>
              <Figure name="mimi-hint" width={600} height={417} alt="Mimi the pig's hint letter: a gate is an empty tile, put a move() between the fences"><L en="Click Mimi the pig for a hint letter." zh="点小猪 Mimi，会收到一封提示信。" /></Figure>
            </div>
          </section>

          <section id="changes"><p className={styles.eyebrow}><L en="Iteration" zh="迭代" /></p><h2><L en="What changed after feedback" zh="根据反馈做的修改" /></h2>
            <ul className={styles.changes}>
              <li><L en={<><strong>Shorter letters.</strong> The tutor said the letters were too long for children to read, so each one is now two or three short sentences.</>} zh={<><strong>信更短了。</strong>老师说信的字太多，小孩读起来不方便，所以每封信改成了两三句短句。</>} /></li>
              <li><L en={<><strong>Block limits.</strong> Every task allows only a few blocks, so the player has to use the new idea instead of writing the same block again and again.</>} zh={<><strong>积木上限。</strong>每个任务只给很少的积木，玩家必须用上新概念，而不是把同一块积木重复写很多遍。</>} /></li>
              <li><L en={<><strong>Gifts unlock blocks.</strong> Each thank-you letter gives the next block: repeat, then if, then the function block, so the reward matches what the player is learning.</>} zh={<><strong>礼物解锁积木。</strong>每封感谢信送出下一块积木：先是 repeat，再是 if，最后是函数积木，奖励和正在学的内容一致。</>} /></li>
              <li><L en={<><strong>Clearer failure feedback.</strong> A failed run shows a red banner that says what went wrong; Fox shakes his head, and Mimi gives hints.</>} zh={<><strong>更清楚的失败反馈。</strong>运行失败时，红色横幅说明哪里错了；Fox 会摇头，Mimi 会给提示。</>} /></li>
              <li><L en={<><strong>Softer sound.</strong> The first sound effects were sharp and tiring, so we replaced them with soft, wooden-sounding effects and a slow music loop.</>} zh={<><strong>更柔和的声音。</strong>最初的音效又尖又累耳朵，后来换成了柔和的木质音效和一段慢节奏的背景音乐。</>} /></li>
            </ul>
            <Figure name="gift-function" width={1600} height={777} alt="Mimi's letter in Level 3: Gift: build_fence(n). Your own block, a function. Now a fence with gates, leave empty tiles, 5 blocks"><L en="A letter after the change: a few short lines, one new block." zh="修改后的信：几句短话，一块新积木。" /></Figure>
          </section>

          <section id="learned"><p className={styles.eyebrow}><L en="Reflection" zh="反思" /></p><h2><L en="What I learned" zh="我学到了什么" /></h2>
            <p><L en="Different groups of users need different things. Designing for children means simple words and very few distractions on the screen, which is not the same as designing for adults. In Code Island that meant letters of two or three short sentences and one new block at a time."
              zh="不同的人群有不同的需求。给孩子设计，要用简单的词，屏幕上不能有太多干扰，这和给成人设计不一样。放到 Code Island 里，就是每封信只写两三句短话，新积木一次只给一块。" /></p>
          </section>

          <section id="scope"><p className={styles.eyebrow}><L en="Scope" zh="范围" /></p><h2><L en="Scope" zh="项目范围" /></h2>
            <div className={styles.scope}><p><L en="A course project for Serious Game (M2 HCI, Université Paris-Saclay), built by a team of two in Unity 6 and delivered as the Unity project and a gameplay video. The design changes come from the tutor’s feedback and our own playthroughs; the game has not been tested with children."
              zh="这是巴黎-萨克雷大学 HCI 硕士二年级“严肃游戏”课的课程项目，由两人小组用 Unity 6 完成，交付内容是 Unity 项目和游戏录屏。上面的设计修改来自老师的反馈和我们自己的试玩；游戏还没有给孩子实际试玩过。" /></p></div>
          </section>
        </article>
      </div>
      <footer className={styles.footer}><Link href="/projects"><L en="← Back to projects" zh="← 回到项目" /></Link><a href="#code-island-content"><L en="Back to top ↑" zh="回到顶部 ↑" /></a><p><L en="Code Island · Serious Game · 2026 · with Sharon Awanbor" zh="Code Island · 严肃游戏 · 2026 · 与 Sharon Awanbor 合作" /></p></footer>
    </main>
  </div>;
}
