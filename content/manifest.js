// 全书地图：目录、分幕、章节 → markdown 文件。
// 加一章：在 content/ 放一个 .md，然后在下面对应幕的 chapters[] 里登记一行（去掉 status:'planned'）。
// 给某章配主题动画：在 visuals.js 里按同样的 id 加一个视觉即可。
export const BOOK = {
  title: '智能体的行为',
  titleEn: 'Agent Action',
  subtitle: '硅碳共生时代，一个自由市场捍卫者对 agentic 经济的回应。',

  acts: [
    {
      id: 'intro', label: '导言',
      chapters: [
        { id: 'introduction', num: '', title: '谁在行动？', file: 'content/00-introduction.md' },
      ],
    },
    {
      id: 'act1', label: '第一幕 · 我们早已身处的奇迹',
      chapters: [
        { id: 'city', num: '1', title: '谁来喂饱一座城', file: 'content/01-city.md' },
        { id: 'price', num: '2', title: '价格：无人能尽知的知识', file: 'content/02-price.md' },
        { id: 'value', num: '3', title: '价值从哪里来', file: 'content/03-value.md' },
        { id: 'entrepreneur', num: '4', title: '企业家：繁荣的火花', file: 'content/04-entrepreneur.md' },
      ],
    },
    {
      id: 'act2', label: '第二幕 · 代理人登场',
      chapters: [
        { id: 'delegation', num: '5', title: '替我行动的人：从仆人到 agent', file: 'content/05-delegation.md' },
        { id: 'wanting', num: '6', title: '机器会“想要”什么吗', file: 'content/06-wanting.md' },
        { id: 'deathless-capital', num: '7', title: '不会死的资本', file: 'content/07-deathless-capital.md' },
        { id: 'money', num: '8', title: '机器用什么钱？', file: 'content/08-money.md' },
        { id: 'intelligence-in-a-box', num: '9', title: '当智能被装进盒子', file: 'content/09-intelligence-in-a-box.md' },
      ],
    },
    {
      id: 'act3', label: '第三幕 · 古老的诱惑卷土重来',
      chapters: [
        { id: 'planners-dream', num: '10', title: '计划者的旧梦', file: 'content/10-planners-dream.md' },
        { id: 'this-time-ai', num: '11', title: '“这次有 AI”', file: 'content/11-this-time-ai.md' },
        { id: 'no-data', num: '12', title: '被废除的市场，长不出数据', file: 'content/12-no-data.md' },
        { id: 'monopoly', num: '13', title: '垄断是真的吗', file: 'content/13-monopoly.md' },
      ],
    },
    {
      id: 'act4', label: '第四幕 · 岔路口',
      chapters: [
        { id: 'after-the-throne', num: '14', title: '我们让出王座之后', file: 'content/14-after-the-throne.md' },
        { id: 'property-not-jobs', num: '15', title: '不是工作，而是财产', file: 'content/15-property-not-jobs.md' },
        { id: 'commanding-heights', num: '16', title: '制高点的捕获', file: 'content/16-commanding-heights.md' },
        { id: 'free-order', num: '17', title: '自由的智能体秩序', file: 'content/17-free-order.md' },
      ],
    },
    {
      id: 'epilogue', label: '尾声',
      chapters: [
        { id: 'dignity', num: '', title: '碳基的尊严', file: 'content/18-dignity.md' },
      ],
    },
  ],
};
