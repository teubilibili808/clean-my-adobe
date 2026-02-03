 "use client";

import { motion } from "framer-motion";
import { AlertTriangle, Terminal } from "lucide-react";

const painPoints = [
  "Creative Cloud 死活卸不掉，反复提示错误代码",
  "安装进度条卡住不动，只能强制退出",
  "盗版 / 正版 Adobe 混装，进程和残留文件乱成一团",
];

const manualPaths = [
  "/Library/Application Support/Adobe",
  "~/Library/Application Support/Adobe",
  "/Library/Preferences/com.adobe.*",
  "~/Library/Caches/Adobe",
  "~/Library/Application Support/Adobe/CoreSync",
];

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-[#00ff00] font-mono flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-4xl space-y-10">
        {/* Hero 区域 */}
        <section className="space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="inline-flex items-center gap-2 rounded-full border border-[#00ff00]/40 bg-black/40 px-3 py-1 text-xs text-[#00ff00]/80"
          >
            <Terminal size={14} className="text-[#00ff00]" />
            <span>clean-my-adobe.sh · 强制卸载 / 深度清理终端脚本</span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.05 }}
            className="space-y-4"
          >
            <h1 className="text-3xl sm:text-4xl md:text-5xl leading-tight text-[#00ff00]">
              Adobe 删不干净？安装失败？
            </h1>
            <p className="text-sm sm:text-base text-[#aaaaaa] max-w-2xl">
              一键强制清理 Mac 上的 Adobe 残留文件，杀掉顽固进程，清空隐藏目录，
              让 Creative Cloud 和全家桶像新机一样重新安装。
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.35, delay: 0.1 }}
            className="flex flex-wrap items-center gap-4"
          >
            <button className="group inline-flex items-center gap-2 rounded-md border border-[#00ff00] bg-[#00ff00] px-5 py-2.5 text-sm font-semibold text-black transition hover:bg-black hover:text-[#00ff00]">
              <span>&gt; 下载清理脚本</span>
              <span className="text-xs opacity-80 group-hover:translate-x-0.5 transition-transform">
                (clean-my-adobe.sh)
              </span>
            </button>
            <span className="text-[11px] sm:text-xs text-[#666666]">
              无 GUI · 纯终端脚本 · 开源可读 · 不做任何联网操作
            </span>
          </motion.div>
        </section>

        {/* 痛点展示 */}
        <section className="space-y-4">
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#ff0000]">
            <AlertTriangle size={14} className="text-[#ff0000]" />
            <span>COMMON ADOBE HELL</span>
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            {painPoints.map((item) => (
              <motion.div
                key={item}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="border border-[#ff0000]/40 bg-black/60 p-3 text-xs text-[#ff9999] sm:text-[13px]"
              >
                <div className="mb-1 text-[10px] uppercase tracking-[0.18em] text-[#ff6666]">
                  // pain
                </div>
                <p>{item}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* 手动教程 - 代码块风格 */}
        <section className="space-y-3">
          <div className="flex items-center justify-between text-xs text-[#888888]">
            <span>clean-my-adobe/manual-mode.sh</span>
            <span>readonly · root required</span>
          </div>

          <div className="overflow-hidden rounded-md border border-[#00ff00]/40 bg-[#020202]">
            <div className="flex items-center gap-2 border-b border-[#00ff00]/20 bg-black/60 px-3 py-2 text-[11px] text-[#666666]">
              <span className="h-2 w-2 rounded-full bg-[#ff0000]" />
              <span className="h-2 w-2 rounded-full bg-[#ffaa00]" />
              <span className="h-2 w-2 rounded-full bg-[#00ff00]" />
              <span className="ml-2 text-[#777777]">zsh · 手动清理模式（不信脚本可以照着删）</span>
            </div>

            <pre className="px-4 py-3 text-xs leading-relaxed text-[#00ff00]/90">
              <code>
                # 1. 先退出所有 Adobe 相关应用{"\n"}
                # 2. 打开 Finder &gt; 前往 &gt; 前往文件夹…{"\n"}
                # 3. 逐个粘贴以下路径，删除 Adobe 残留：{"\n"}
                {"\n"}
                {manualPaths.map((path, index) => (
                  <span key={path}>
                    {index + 1}. {path}
                    {"\n"}
                  </span>
                ))}
                {"\n"}
                # 提示：部分目录需要管理员密码；删除后重启再尝试安装 Adobe。{"\n"}
              </code>
            </pre>
          </div>
        </section>

        {/* 页脚 */}
        <footer className="border-t border-[#111111] pt-4 text-[11px] text-[#555555] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <span>© {new Date().getFullYear()} clean-my-adobe · All rights reserved.</span>
          <span className="text-[#444444]">
            本工具与 Adobe 官方无任何关联，仅供个人学习 / 自救使用。
          </span>
        </footer>
      </div>
    </main>
  );
}
