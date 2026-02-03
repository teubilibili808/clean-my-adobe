#!/usr/bin/env bash

# clean-my-adobe.sh
# 强制清理 macOS 上常见的 Adobe 残留目录

set -o errexit
set -o nounset
set -o pipefail

GREEN="\033[0;32m"
YELLOW="\033[1;33m"
RED="\033[0;31m"
RESET="\033[0m"

echo ""
echo "========================================="
echo "  clean-my-adobe.sh - Adobe 深度清理脚本"
echo "========================================="
echo ""

# 检查并获取 sudo 权限
if [[ "${EUID:-$(id -u)}" -ne 0 ]]; then
  echo -e "${YELLOW}[INFO] 本脚本需要管理员权限 (sudo)。${RESET}"
  echo ""
  exec sudo -- "$0" "$@"
fi

echo -e "${YELLOW}[WARN] 即将 rm -rf 删除一批 Adobe 相关目录。${RESET}"
echo "这些目录通常是缓存 / 残留文件，但删除后某些 Adobe 应用将被完全移除。"
echo ""
read -r -p "确认继续执行清理操作？输入小写 y 然后回车以继续 [y/N]: " CONFIRM

if [[ "${CONFIRM}" != "y" ]]; then
  echo ""
  echo -e "${RED}[ABORT] 用户取消操作，未做任何更改。${RESET}"
  exit 1
fi

echo ""
echo -e "${GREEN}[START] 开始清理 Adobe 残留目录...${RESET}"
echo ""

# 待清理目录 / 模式列表
TARGETS=(
  "/Library/Application Support/Adobe"
  "/Library/Application Support/Adobe/CoreSync"
  "/Library/Preferences/com.adobe.*"
  "/Library/Preferences/Adobe"
  "/Library/Logs/Adobe"
  "/Library/Caches/Adobe"
  "/Users/Shared/Adobe"

  "${HOME}/Library/Application Support/Adobe"
  "${HOME}/Library/Application Support/Adobe/CoreSync"
  "${HOME}/Library/Caches/Adobe"
  "${HOME}/Library/Preferences/Adobe"
  "${HOME}/Library/Logs/Adobe"

  "/Applications/Adobe*"
  "/Applications/Utilities/Adobe*"
)

for pattern in "${TARGETS[@]}"; do
  # 使用 nullglob 避免找不到匹配时保留原始通配符
  shopt -s nullglob
  matches=( $pattern )
  shopt -u nullglob

  if [[ ${#matches[@]} -eq 0 ]]; then
    echo -e "${YELLOW}[SKIP] 未找到：${pattern}${RESET}"
    continue
  fi

  for path in "${matches[@]}"; do
    if [[ -e "${path}" ]]; then
      rm -rf -- "${path}" 2>/dev/null || true
      echo -e "${GREEN}[OK] 已删除：${path}${RESET}"
    else
      echo -e "${YELLOW}[SKIP] 不存在：${path}${RESET}"
    fi
  done
done

echo ""
echo -e "${GREEN}[DONE] Adobe 常见残留目录清理完成。${RESET}"
echo "建议：重启 macOS 后，再重新安装 Adobe / Creative Cloud。"
echo ""
