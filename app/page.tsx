import React from 'react';
import { Github, ExternalLink, Mail, Code2, Terminal, Cpu, Send, X as XIcon } from 'lucide-react';

// ==========================================
// 👇 在这里修改你的个人信息和项目数据
// ==========================================

const personalInfo = {
  name: "程序猿小白CodeBai",
  title: "独立开发者 / 全栈工程师 / 创意编程",
  bio: "我热衷于构建解决实际问题的小工具，也喜欢在代码世界里探索有趣的创意交互。",
  socials: {
    twitter: "https://x.com/Abisidian_pump",
    email: "mailto:wqc200813843@gmail.com",
    telegram: "https://t.me/abisidian"
  }
};

const projects = [
  {
    title: "项目名称 A",
    description: "这是一个非常酷的 Web3 数据监控工具，帮助用户实时捕捉套利机会。",
    tags: ["Next.js", "Web3.js", "Tailwind"],
    demoLink: "https://demo.com",
    repoLink: "https://github.com/yourname/project-a",
    // 如果没有图片，可以用渐变色代替，或者放 '/images/project1.png'
    color: "bg-gradient-to-br from-purple-500 to-indigo-600"
  },
  {
    title: "趣味小游戏合集",
    description: "包含贪吃蛇、俄罗斯方块等经典的复刻版本，增加了联机对战功能。",
    tags: ["TypeScript", "Canvas", "Socket.io"],
    demoLink: "https://game.com",
    repoLink: "https://github.com/yourname/games",
    color: "bg-gradient-to-br from-orange-400 to-pink-500"
  },
  {
    title: "自动化 CLI 工具",
    description: "一个命令行工具，用于快速生成项目模版，提升开发效率 200%。",
    tags: ["Node.js", "Rust", "CLI"],
    demoLink: null, // 如果没有演示链接，设为 null 即可
    repoLink: "https://github.com/yourname/cli-tool",
    color: "bg-gradient-to-br from-emerald-400 to-cyan-500"
  },
  {
    title: "个人博客系统",
    description: "基于 Markdown 的静态博客生成器，极简设计，专注于写作体验。",
    tags: ["Astro", "Vue"],
    demoLink: "https://blog.com",
    repoLink: "https://github.com/yourname/blog",
    color: "bg-gradient-to-br from-slate-500 to-slate-700"
  }
];

// ==========================================
// 👇 下面是页面组件 (通常不需要大改)
// ==========================================

export default function Portfolio() {
  return (
    <div className="min-h-screen bg-[#fdfaf1] text-[#0a0a0a] font-sans selection:bg-yellow-200 selection:text-black">
      
      {/* 1. 顶部导航与 Hero 区域 */}
      <header className="max-w-6xl mx-auto px-6 py-16 md:py-24">
        <div className="rounded-3xl border-[4px] border-black bg-white/95 shadow-[16px_16px_0_#0f172a] p-8 md:p-12 space-y-8">
          <div className="inline-flex items-center gap-2 text-[#0f172a] font-semibold bg-yellow-300 border-[3px] border-black px-4 py-2 rounded-full shadow-[8px_8px_0_#0f172a] uppercase tracking-tight">
            <Terminal size={16} />
            <span>Portfolio Hub</span>
          </div>

          <div className="space-y-4 md:space-y-6">
            <h1 className="text-4xl md:text-6xl font-black tracking-tight leading-tight">
              {personalInfo.name} 
            </h1>
            
            <p className="text-lg md:text-xl text-[#1f2937] max-w-3xl leading-relaxed">
              {personalInfo.title}。<br />
              {personalInfo.bio}
            </p>
          </div>

          {/* 社交链接 */}
          <div className="flex gap-4 pt-2 flex-wrap">
            <SocialButton href={personalInfo.socials.twitter} icon={<XIcon size={20} />} label="X" />
            <SocialButton href={personalInfo.socials.email} icon={<Mail size={20} />} label="Email" />
            <SocialButton href={personalInfo.socials.telegram} icon={<Send size={20} />} label="Telegram" />
          </div>
        </div>
      </header>

      {/* 2. 项目展示区域 */}
      <main className="max-w-6xl mx-auto px-6 pb-24">
        <div className="flex items-center gap-3 mb-10">
          <Code2 className="text-[#0f172a]" />
          <div className="flex items-center gap-3 bg-yellow-200 border-[3px] border-black px-4 py-2 rounded-full shadow-[10px_10px_0_#0f172a]">
            <h2 className="text-2xl md:text-3xl font-black tracking-tight">精选项目</h2>
            <span className="text-sm font-semibold text-[#0f172a]/80">High Contrast · Thick Borders</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <ProjectCard key={index} project={project} />
          ))}
        </div>
      </main>

      {/* 3. 页脚 */}
      <footer className="border-t-[4px] border-black bg-[#0f172a] text-[#fdfbf4]">
        <div className="max-w-6xl mx-auto px-6 py-12 flex flex-col md:flex-row justify-between items-center gap-4 text-sm font-medium">
          <p>© {new Date().getFullYear()} {personalInfo.name}. All rights reserved.</p>
          <p>Built with Next.js & Tailwind CSS</p>
        </div>
      </footer>
    </div>
  );
}

// --- 子组件：社交按钮 ---
function SocialButton({ href, icon, label }: { href: string; icon: React.ReactNode; label: string }) {
  return (
    <a 
      href={href} 
      target="_blank" 
      rel="noopener noreferrer"
      className="inline-flex items-center justify-center gap-2 px-4 py-3 bg-[#0f172a] text-[#fdfbf4] border-[3px] border-black rounded-full shadow-[8px_8px_0_#0f172a] transition-all duration-200 ease-in-out hover:-translate-x-1 hover:-translate-y-1 hover:shadow-[14px_14px_0_#0f172a] active:translate-x-1 active:translate-y-1 active:shadow-[0_0_0_#0f172a]"
      aria-label={label}
    >
      {icon}
    </a>
  );
}

// --- 子组件：项目卡片 ---
function ProjectCard({ project }: { project: any }) {
  return (
    <div className="group relative bg-white rounded-2xl border-[4px] border-black overflow-hidden shadow-[10px_10px_0_#0f172a] transition-all duration-200 ease-in-out hover:-translate-x-1 hover:-translate-y-1 hover:shadow-[18px_18px_0_#0f172a] active:translate-x-1 active:translate-y-1 active:shadow-[0_0_0_#0f172a] flex flex-col">
      {/* 卡片封面：这里用了纯色渐变，你可以换成 <img src="..." /> */}
      <div className={`h-40 ${project.color} flex items-center justify-center relative overflow-hidden border-b-[4px] border-black`}>
        <Cpu className="text-white/30 w-24 h-24 absolute -bottom-4 -right-4 rotate-12 group-hover:scale-110 transition-transform duration-500" />
      </div>

      <div className="p-6 flex-1 flex flex-col">
        <h3 className="text-xl font-extrabold mb-3 group-hover:text-[#0f172a] transition-colors">
          {project.title}
        </h3>
        <p className="text-[#1f2937] text-sm mb-5 leading-relaxed line-clamp-3 flex-1">
          {project.description}
        </p>
        
        {/* 标签 */}
        <div className="flex flex-wrap gap-2 mb-6">
          {project.tags.map((tag: string) => (
            <span key={tag} className="px-3 py-1 bg-yellow-100 text-[#0f172a] text-xs rounded-full font-semibold border-[2px] border-black shadow-[4px_4px_0_#0f172a]">
              {tag}
            </span>
          ))}
        </div>

        {/* 按钮链接 */}
        <div className="flex items-center gap-3 mt-auto">
          {project.demoLink && (
            <a 
              href={project.demoLink} 
              target="_blank" 
              className="flex-1 flex items-center justify-center gap-2 bg-[#0f172a] text-[#fdfbf4] py-3 rounded-xl text-sm font-bold border-[3px] border-black shadow-[8px_8px_0_#0f172a] transition-all duration-200 ease-in-out hover:-translate-x-1 hover:-translate-y-1 hover:shadow-[14px_14px_0_#0f172a] active:translate-x-1 active:translate-y-1 active:shadow-[0_0_0_#0f172a]"
            >
              <ExternalLink size={16} /> 体验
            </a>
          )}
          <a 
            href={project.repoLink} 
            target="_blank" 
            className={`flex items-center justify-center gap-2 bg-white text-[#0f172a] py-3 rounded-xl text-sm font-bold border-[3px] border-black shadow-[8px_8px_0_#0f172a] transition-all duration-200 ease-in-out hover:-translate-x-1 hover:-translate-y-1 hover:shadow-[14px_14px_0_#0f172a] active:translate-x-1 active:translate-y-1 active:shadow-[0_0_0_#0f172a] ${!project.demoLink ? 'flex-1' : 'px-4'}`}
            title="查看源码"
          >
            <Github size={18} /> {project.demoLink ? '' : '源码'}
          </a>
        </div>
      </div>
    </div>
  );
}
