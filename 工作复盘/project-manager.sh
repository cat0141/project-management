#!/bin/bash

# 多项目管理脚本
# 用法：./project-manager.sh [command] [args]

PROJECTS_FILE="/root/.openclaw/workspace/工作复盘/项目状态.json"

# 颜色定义
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# 显示帮助
show_help() {
    echo -e "${BLUE}================================${NC}"
    echo -e "${BLUE}   多项目管理脚本 v1.0${NC}"
    echo -e "${BLUE}================================${NC}"
    echo ""
    echo "用法：./project-manager.sh <命令> [参数]"
    echo ""
    echo "命令:"
    echo "  start <项目路径> <端口>  - 启动项目（Vite + 内网穿透）"
    echo "  stop <端口>              - 停止指定端口的项目"
    echo "  stopall                  - 停止所有项目"
    echo "  list                     - 列出所有运行中的项目"
    echo "  status <端口>            - 查看指定项目状态"
    echo "  clean                    - 清理所有 Vite 和 cloudflared 进程"
    echo "  help                     - 显示帮助信息"
    echo ""
    echo "示例:"
    echo "  ./project-manager.sh start /path/to/project 3000"
    echo "  ./project-manager.sh stop 3000"
    echo "  ./project-manager.sh list"
}

# 检查端口是否被占用
check_port() {
    local port=$1
    if lsof -Pi :$port -sTCP:LISTEN -t >/dev/null ; then
        return 0  # 端口被占用
    else
        return 1  # 端口空闲
    fi
}

# 启动项目
start_project() {
    local project_path=$1
    local port=$2
    
    if [ -z "$project_path" ] || [ -z "$port" ]; then
        echo -e "${RED}错误：请提供项目路径和端口号${NC}"
        echo "用法：./project-manager.sh start <项目路径> <端口>"
        exit 1
    fi
    
    # 检查端口
    if check_port $port; then
        echo -e "${RED}错误：端口 $port 已被占用${NC}"
        exit 1
    fi
    
    echo -e "${GREEN}正在启动项目：$project_path${NC}"
    echo -e "${GREEN}端口：$port${NC}"
    
    # 进入项目目录
    cd "$project_path" || exit 1
    
    # 启动 Vite（后台运行）
    echo -e "${YELLOW}启动 Vite 开发服务器...${NC}"
    nohup npm run dev > vite.log 2>&1 &
    VITE_PID=$!
    echo -e "${GREEN}✓ Vite 已启动 (PID: $VITE_PID)${NC}"
    
    # 等待 Vite 启动
    sleep 3
    
    # 启动 Cloudflare Tunnel（后台运行）
    echo -e "${YELLOW}启动 Cloudflare Tunnel...${NC}"
    nohup cloudflared tunnel --url http://localhost:$port > tunnel.log 2>&1 &
    TUNNEL_PID=$!
    echo -e "${GREEN}✓ Tunnel 已启动 (PID: $TUNNEL_PID)${NC}"
    
    # 等待隧道生成链接
    sleep 5
    
    # 从日志中提取链接
    if [ -f tunnel.log ]; then
        TUNNEL_URL=$(grep "trycloudflare.com" tunnel.log | tail -1 | grep -oP 'https://[^\s"]+')
        if [ ! -z "$TUNNEL_URL" ]; then
            echo ""
            echo -e "${BLUE}================================${NC}"
            echo -e "${GREEN}✓ 项目启动成功！${NC}"
            echo -e "${BLUE}================================${NC}"
            echo -e "外网访问：${GREEN}$TUNNEL_URL${NC}"
            echo -e "本地访问：${GREEN}http://localhost:$port${NC}"
            echo -e "Vite PID: ${YELLOW}$VITE_PID${NC}"
            echo -e "Tunnel PID: ${YELLOW}$TUNNEL_PID${NC}"
            echo ""
            
            # 记录到项目状态文件
            echo "{\"path\": \"$project_path\", \"port\": $port, \"vite_pid\": $VITE_PID, \"tunnel_pid\": $TUNNEL_PID, \"url\": \"$TUNNEL_URL\", \"started_at\": \"$(date -Iseconds)\"}" >> "$PROJECTS_FILE"
        else
            echo -e "${YELLOW}⚠ 隧道链接尚未生成，请查看 tunnel.log${NC}"
        fi
    fi
}

# 停止项目
stop_project() {
    local port=$1
    
    if [ -z "$port" ]; then
        echo -e "${RED}错误：请提供端口号${NC}"
        exit 1
    fi
    
    echo -e "${YELLOW}正在停止端口 $port 的项目...${NC}"
    
    # 杀死占用端口的进程
    local pid=$(lsof -ti:$port)
    if [ ! -z "$pid" ]; then
        kill -9 $pid 2>/dev/null
        echo -e "${GREEN}✓ 已停止端口 $port 的进程 (PID: $pid)${NC}"
    fi
    
    # 杀死对应的 tunnel 进程
    local tunnel_pid=$(ps aux | grep "cloudflared.*localhost:$port" | grep -v grep | awk '{print $2}')
    if [ ! -z "$tunnel_pid" ]; then
        kill -9 $tunnel_pid 2>/dev/null
        echo -e "${GREEN}✓ 已停止 Tunnel 进程 (PID: $tunnel_pid)${NC}"
    fi
    
    echo -e "${GREEN}✓ 项目已停止${NC}"
}

# 停止所有项目
stop_all() {
    echo -e "${YELLOW}正在停止所有项目...${NC}"
    
    # 停止所有 Vite 进程
    pkill -f "node.*vite" 2>/dev/null
    echo -e "${GREEN}✓ 已停止所有 Vite 进程${NC}"
    
    # 停止所有 cloudflared 进程
    pkill -f cloudflared 2>/dev/null
    echo -e "${GREEN}✓ 已停止所有 Tunnel 进程${NC}"
    
    # 清空项目状态文件
    > "$PROJECTS_FILE"
    
    echo -e "${GREEN}✓ 所有项目已停止${NC}"
}

# 列出所有运行中的项目
list_projects() {
    echo -e "${BLUE}================================${NC}"
    echo -e "${BLUE}   运行中的项目${NC}"
    echo -e "${BLUE}================================${NC}"
    echo ""
    
    # 查找所有 Vite 进程
    local vite_processes=$(ps aux | grep "node.*vite" | grep -v grep)
    
    if [ -z "$vite_processes" ]; then
        echo -e "${YELLOW}当前没有运行中的项目${NC}"
        return
    fi
    
    echo -e "${GREEN}项目路径                          端口    PID${NC}"
    echo "-----------------------------------------------------------"
    
    ps aux | grep "node.*vite" | grep -v grep | while read -r line; do
        pid=$(echo $line | awk '{print $2}')
        port=$(lsof -Pi :$pid -sTCP:LISTEN 2>/dev/null | grep LISTEN | awk '{print $9}' | cut -d':' -f2)
        if [ -z "$port" ]; then
            port="未知"
        fi
        
        # 提取项目路径
        project_path=$(echo $line | grep -oP '/[^\s]+/site' | head -1)
        if [ -z "$project_path" ]; then
            project_path="未知"
        fi
        
        # 缩短路径显示
        short_path=$(echo "$project_path" | rev | cut -d'/' -f1-3 | rev)
        
        printf "%-35s %-7s %s\n" "$short_path" ":$port" "$pid"
    done
    
    echo ""
    echo -e "${BLUE}================================${NC}"
}

# 查看项目状态
project_status() {
    local port=$1
    
    if [ -z "$port" ]; then
        echo -e "${RED}错误：请提供端口号${NC}"
        exit 1
    fi
    
    echo -e "${BLUE}================================${NC}"
    echo -e "${BLUE}   项目状态 (端口 $port)${NC}"
    echo -e "${BLUE}================================${NC}"
    echo ""
    
    # 检查端口
    if check_port $port; then
        echo -e "端口状态：${GREEN}● 运行中${NC}"
        
        # 获取进程信息
        local pid=$(lsof -ti:$port)
        echo -e "进程 PID: ${YELLOW}$pid${NC}"
        
        # 获取项目路径
        local project_path=$(ps -p $pid -o args= | grep -oP '/[^\s]+/site' | head -1)
        echo -e "项目路径：${YELLOW}$project_path${NC}"
        
        # 检查隧道
        local tunnel_pid=$(ps aux | grep "cloudflared.*localhost:$port" | grep -v grep | awk '{print $2}')
        if [ ! -z "$tunnel_pid" ]; then
            echo -e "Tunnel 状态：${GREEN}● 运行中 (PID: $tunnel_pid)${NC}"
            
            # 获取隧道链接
            local tunnel_log="$project_path/../tunnel.log"
            if [ -f "$tunnel_log" ]; then
                local tunnel_url=$(grep "trycloudflare.com" "$tunnel_log" | tail -1 | grep -oP 'https://[^\s"]+')
                if [ ! -z "$tunnel_url" ]; then
                    echo -e "外网链接：${GREEN}$tunnel_url${NC}"
                fi
            fi
        else
            echo -e "Tunnel 状态：${RED}○ 未运行${NC}"
        fi
    else
        echo -e "端口状态：${RED}○ 未运行${NC}"
    fi
    
    echo ""
    echo -e "${BLUE}================================${NC}"
}

# 清理所有进程
clean_processes() {
    echo -e "${YELLOW}清理所有 Vite 和 Cloudflare 进程...${NC}"
    
    # 杀死所有 Vite 进程
    pkill -9 -f "node.*vite" 2>/dev/null
    echo -e "${GREEN}✓ 已清理 Vite 进程${NC}"
    
    # 杀死所有 cloudflared 进程
    pkill -9 -f cloudflared 2>/dev/null
    echo -e "${GREEN}✓ 已清理 Cloudflare 进程${NC}"
    
    # 清理日志文件
    find /root/.openclaw/workspace -name "vite.log" -delete 2>/dev/null
    find /root/.openclaw/workspace -name "tunnel.log" -delete 2>/dev/null
    echo -e "${GREEN}✓ 已清理日志文件${NC}"
    
    # 清空项目状态文件
    > "$PROJECTS_FILE"
    
    echo -e "${GREEN}✓ 清理完成${NC}"
}

# 主程序
case "$1" in
    start)
        start_project "$2" "$3"
        ;;
    stop)
        stop_project "$2"
        ;;
    stopall)
        stop_all
        ;;
    list)
        list_projects
        ;;
    status)
        project_status "$2"
        ;;
    clean)
        clean_processes
        ;;
    help|--help|-h)
        show_help
        ;;
    *)
        echo -e "${RED}错误：未知命令 '$1'${NC}"
        show_help
        exit 1
        ;;
esac
