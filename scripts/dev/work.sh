#!/usr/bin/env bash
# ==============================================================================
# China-v2 Interactive CLI Workspace Tool (Lesson Chapter & Role Based)
# ==============================================================================

# Text formatting helper
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[0;33m'
BLUE='\033[0;34m'
MAGENTA='\033[0;35m'
CYAN='\033[0;36m'
BOLD='\033[1m'
NC='\033[0m' # No Color

PROJECT_DIR="$( cd "$( dirname "${BASH_SOURCE[0]}" )/../.." && pwd )"
cd "$PROJECT_DIR"

# Parse GROUP_TASKS.md dynamically using Python helper
if [ -f "$PROJECT_DIR/scripts/data/parse-groups.py" ]; then
    eval "$(python3 "$PROJECT_DIR/scripts/data/parse-groups.py")"
else
    echo -e "${RED}ข้อผิดพลาด: ไม่พบสคริปต์วิเคราะห์กลุ่ม scripts/data/parse-groups.py${NC}"
    exit 1
fi

function clear_header() {
    clear
    echo -e "${CYAN}${BOLD}"
    echo "========================================================"
    echo "      CHINA-V2 MULTI-GROUP WORKSPACE ASSISTANT CLI      "
    echo "========================================================"
    echo -e " ระบบจัดการงานแบ่งกลุ่มบทเรียน และควบคุมสิทธิ์การเข้าใช้งาน${NC}"
    echo "--------------------------------------------------------"
}

# View file content using less
function view_file_content() {
    local file_path="$1"
    local file_name="$2"
    
    # Resolve absolute path if relative
    if [[ "$file_path" != /* ]]; then
        file_path="$PROJECT_DIR/$file_path"
    fi
    
    if [ -f "$file_path" ]; then
        clear
        echo -e "${MAGENTA}${BOLD}=== กำลังเปิดไฟล์: $file_name ===${NC}"
        echo -e "${YELLOW}(กดปุ่ม 'q' บนคีย์บอร์ด เพื่อปิดการอ่านเอกสารนี้และกลับเมนู)${NC}"
        echo "--------------------------------------------------------"
        sleep 1
        less -R "$file_path"
    else
        echo -e "${RED}ข้อผิดพลาด: ไม่พบไฟล์ที่ $file_path${NC}"
        read -p "กด Enter เพื่อทำต่อ..." temp
    fi
}

# Write/Edit file content
function edit_file_content() {
    local file_path="$1"
    local file_name="$2"
    
    # Resolve absolute path if relative
    if [[ "$file_path" != /* ]]; then
        file_path="$PROJECT_DIR/$file_path"
    fi
    
    # Create parent directories if they don't exist
    mkdir -p "$(dirname "$file_path")"
    
    # If file doesn't exist, create a template
    if [ ! -f "$file_path" ]; then
        echo -e "${YELLOW}กำลังสร้างไฟล์เอกสารใหม่เนื่องจากยังไม่มีไฟล์นี้...${NC}"
        cat <<EOF > "$file_path"
# $file_name
- ผู้รับผิดชอบ: $rowner
- ยูนิตที่ดูแล: $rname
- วันที่เริ่มต้น: $(date +%Y-%m-%d)

## 📝 บันทึกความคืบหน้าของบทเรียนย่อย
- [ ] รวบรวมคำศัพท์/ไวยากรณ์/บทสนทนา
- [ ] ออกแบบและพัฒนา Component UI ของยูนิตย่อย
- [ ] ทดสอบความถูกต้องบนระบบ

## 📖 เนื้อหารายละเอียดของยูนิตย่อย
(เขียนเนื้อหาและโค้ดตัวอย่างที่ใช้ในยูนิตย่อยนี้ได้เลย...)
EOF
        echo -e "${GREEN}สร้างไฟล์สำเร็จที่ $file_path${NC}"
        sleep 1
    fi
    
    # Check if nano or vi is available
    if command -v nano >/dev/null 2>&1; then
        nano "$file_path"
    elif command -v vi >/dev/null 2>&1; then
        vi "$file_path"
    else
        clear
        echo -e "${RED}ขออภัย: ไม่พบโปรแกรมแก้ไขข้อความ (nano หรือ vi) ในเครื่องนี้${NC}"
        echo -e "กรุณาเปิดแก้ไขไฟล์นี้ด้วยโปรแกรมภายนอก (เช่น VS Code) ที่เส้นทาง:"
        echo -e "${BOLD}${BLUE}$file_path${NC}"
        echo "--------------------------------------------------------"
        read -p "กด Enter เพื่อทำต่อ..." temp
    fi
}

# Navigate to code folder
function open_code_folder() {
    local folder_path="$1"
    
    if [[ "$folder_path" != /* ]]; then
        folder_path="$PROJECT_DIR/$folder_path"
    fi
    
    mkdir -p "$folder_path"
    
    while true; do
        clear
        echo -e "${CYAN}${BOLD}=== โฟลเดอร์งานพัฒนาโค้ดสำหรับคุณ ===${NC}"
        echo -e "ตำแหน่งโฟลเดอร์: ${BOLD}${BLUE}$folder_path${NC}"
        echo "--------------------------------------------------------"
        echo -e "  ${GREEN}[1]${NC} ย้าย Terminal ของคุณไปยังโฟลเดอร์นี้เพื่อทำงาน (แสดงคำสั่ง)"
        echo -e "  ${GREEN}[2]${NC} สร้างไฟล์ React Component ตัวอย่างในโฟลเดอร์นี้"
        echo -e "  ${GREEN}[3]${NC} ย้อนกลับ"
        echo "--------------------------------------------------------"
        read -p "กรุณาเลือกคำสั่ง [1-3]: " fold_choice
        case $fold_choice in
            1)
                clear
                echo -e "${GREEN}รันคำสั่งด้านล่างนี้ใน Terminal ของคุณเพื่อเริ่มเขียนโค้ด:${NC}"
                echo -e "${BOLD}cd \"$folder_path\"${NC}"
                echo ""
                read -p "กด Enter เพื่อย้อนกลับ..." temp
                ;;
            2)
                local comp_file="$folder_path/index.jsx"
                if [ -f "$comp_file" ]; then
                    echo -e "${YELLOW}มีไฟล์ component อยู่แล้วในโฟลเดอร์นี้ (${comp_file})${NC}"
                else
                    cat <<EOF > "$comp_file"
import React from 'react';

// Component สำหรับ $rname
export default function UnitComponent() {
  return (
    <div className="p-6 bg-slate-800 text-white rounded-lg shadow-md border border-slate-700">
      <h2 className="text-xl font-bold mb-2">$rname</h2>
      <p className="text-slate-400 mb-4">รับผิดชอบโดย: $rowner</p>
      <div className="p-4 bg-slate-900 rounded border border-slate-800 text-center text-emerald-400">
        ยินดีต้อนรับสู่ยูนิตย่อย! เริ่มต้นเขียน UI ของคุณที่นี่
      </div>
    </div>
  );
}
EOF
                    echo -e "${GREEN}สร้างไฟล์ component ตัวอย่างสำเร็จที่: $comp_file${NC}"
                fi
                read -p "กด Enter เพื่อทำต่อ..." temp
                ;;
            3) return ;;
            *)
                echo -e "${RED}หมายเลขไม่ถูกต้อง${NC}"
                sleep 1
                ;;
        esac
    done
}

# Show database content for a specific lesson
function show_db_data() {
    local lesson_id="$1"
    clear
    if [ -f "$PROJECT_DIR/scripts/data/db-viewer.py" ]; then
        python3 "$PROJECT_DIR/scripts/data/db-viewer.py" "$lesson_id"
    else
        echo -e "${RED}ข้อผิดพลาด: ไม่พบสคริปต์ดูข้อมูลฐานข้อมูล scripts/data/db-viewer.py${NC}"
    fi
    echo "--------------------------------------------------------"
    read -p "กด Enter เพื่อย้อนกลับ..." temp
}

function show_menu() {
    echo -e "${BOLD}กรุณาเลือกส่วนงานที่ต้องการทำ (Select where to work):${NC}"
    echo -e "  ${GREEN}[1]${NC} ดูสถานะและจัดการระบบ Docker (Frontend, Backend, Database)"
    echo -e "  ${GREEN}[2]  เข้าทำงานส่วน Frontend React (apps/frontend)"
    echo -e "  ${GREEN}[3]  เข้าทำงานส่วน Backend API (apps/backend)"
    echo -e "  ${GREEN}[4]  เข้าทำงานส่วน Database (database/init)"
    echo -e "  ${GREEN}[5]  อ่านรายงานและเอกสารโครงการ (docs)"
    echo -e "  ${GREEN}[6]  ย้อนกลับไปเลือกบทเรียน / กลุ่มงาน"
    echo -e "  ${GREEN}[7]  ออกจากโปรแกรม (Exit)"
    echo "--------------------------------------------------------"
}

function manage_docker() {
    clear
    echo -e "${CYAN}${BOLD}=== จัดการระบบ Docker (Docker Management) ===${NC}"
    docker compose ps
    echo "--------------------------------------------------------"
    echo -e "  [1] เริ่มระบบทั้งหมด (docker compose up -d)"
    echo -e "  [2] ปิดระบบทั้งหมด (docker compose down)"
    echo -e "  [3] ดู Log ของระบบ Backend (docker compose logs backend)"
    echo -e "  [4] ดู Log ของ Frontend ทั้งศูนย์กลางและ 5 กลุ่ม"
    echo -e "  [5] ย้อนกลับเมนูหลัก"
    echo "--------------------------------------------------------"
    read -p "เลือกคำสั่ง [1-5]: " dk_choice
    case $dk_choice in
        1)
            echo -e "${YELLOW}กำลังเริ่มระบบด้วย Docker Compose...${NC}"
            docker compose up -d --build
            read -p "กด Enter เพื่อทำต่อ..." temp
            ;;
        2)
            echo -e "${YELLOW}กำลังปิดระบบด้วย Docker Compose...${NC}"
            docker compose down
            read -p "กด Enter เพื่อทำต่อ..." temp
            ;;
        3)
            docker compose logs -f --tail=50 backend
            ;;
        4)
            docker compose logs -f --tail=50 central-frontend group1-frontend group2-frontend group3-frontend group4-frontend group5-frontend
            ;;
        *)
            return
            ;;
    esac
}

function work_frontend() {
    clear
    echo -e "${CYAN}${BOLD}=== ทำงานส่วน Frontend React ===${NC}"
    echo -e "พิกัดโฟลเดอร์: ${BLUE}apps/frontend/${NC}"
    echo -e "พอร์ตสำหรับแสดงผล: ${YELLOW}http://localhost:8101${NC}"
    echo "--------------------------------------------------------"
    echo -e "ไฟล์หลักที่ใช้พัฒนา UI:"
    echo -e " - ${BOLD}CentralApp.jsx:${NC} [apps/frontend/src/surfaces/central-8101/CentralApp.jsx]"
    echo -e " - ${BOLD}GroupPortalApp.jsx:${NC} [apps/frontend/src/shared/features/group-portal/GroupPortalApp.jsx]"
    echo -e " - ${BOLD}Group3App.jsx:${NC} [apps/frontend/src/surfaces/group-3-8104/Group3App.jsx]"
    echo -e " - ${BOLD}global.css:${NC} [apps/frontend/src/shared/styles/global.css]"
    echo "--------------------------------------------------------"
    echo -e "  [1] ย้าย Terminal ไปยังโฟลเดอร์ apps/frontend และรันแบบ local (npm run dev)"
    echo -e "  [2] ย้อนกลับเมนูหลัก"
    echo "--------------------------------------------------------"
    read -p "เลือกคำสั่ง [1-2]: " fe_choice
    if [ "$fe_choice" = "1" ]; then
        echo -e "${GREEN}กรุณารันคำสั่งนี้ใน shell ของคุณ:${NC}"
        echo -e "${BOLD}cd apps/frontend && npm run dev${NC}"
        read -p "กด Enter เพื่อทำต่อ..." temp
    fi
}

function work_backend() {
    clear
    echo -e "${CYAN}${BOLD}=== ทำงานส่วน Backend API ===${NC}"
    echo -e "พิกัดโฟลเดอร์: ${BLUE}apps/backend/${NC}"
    echo -e "พอร์ต API หลัก: ${YELLOW}http://localhost:5101${NC}"
    echo "--------------------------------------------------------"
    echo -e "ไฟล์สำคัญ:"
    echo -e " - ${BOLD}app.js:${NC} [apps/backend/src/app.js] (Express application)"
    echo -e " - ${BOLD}server.js:${NC} [apps/backend/src/server.js] (Server listener)"
    echo -e " - ${BOLD}modules/:${NC} [apps/backend/src/modules] (API domains)"
    echo -e " - ${BOLD}db.js:${NC} [apps/backend/src/lib/db.js] (Database connection pool)"
    echo "--------------------------------------------------------"
    echo -e "  [1] ตรวจสอบ API Health (curl http://localhost:5101/health)"
    echo -e "  [2] ตรวจสอบหน้า Dashboard API (curl http://localhost:5101/api/dashboard)"
    echo -e "  [3] ย้อนกลับเมนูหลัก"
    echo "--------------------------------------------------------"
    read -p "เลือกคำสั่ง [1-3]: " be_choice
    case $be_choice in
        1)
            curl -s http://localhost:5101/health | grep -q "ok" && echo -e "${GREEN}Backend API & DB: OK${NC}" || echo -e "${RED}Backend API offline or database error!${NC}"
            read -p "กด Enter เพื่อทำต่อ..." temp
            ;;
        2)
            curl -s http://localhost:5101/api/dashboard
            echo ""
            read -p "กด Enter เพื่อทำต่อ..." temp
            ;;
        *)
            return
            ;;
    esac
}

function work_database() {
    clear
    echo -e "${CYAN}${BOLD}=== ทำงานส่วน Database ===${NC}"
    echo -e "พิกัดโฟลเดอร์: ${BLUE}database/init/${NC}"
    echo "--------------------------------------------------------"
    echo -e "ไฟล์สำหรับการตั้งค่าข้อมูลบทเรียน:"
    echo -e " - ${BOLD}001_schema.sql:${NC} โครงสร้างตาราง (lessons, vocabulary, quiz_questions...)"
    echo -e " - ${BOLD}002_seed.sql:${NC} ข้อมูลตั้งต้นที่ใช้ในแต่ละบทเรียน"
    echo -e " - ${BOLD}003_current_data.sql:${NC} สมาชิกจริง เนื้อหาตัวอย่าง และพอร์ตปัจจุบัน"
    echo "--------------------------------------------------------"
    echo -e "  [1] ย้อนกลับเมนูหลัก"
    echo "--------------------------------------------------------"
    read -p "เลือกคำสั่ง [1]: " db_choice
}

function work_docs() {
    while true; do
        clear
        echo -e "${CYAN}${BOLD}=== เอกสารและคู่มือโครงการ ===${NC}"
        echo "--------------------------------------------------------"
        echo -e "  ${GREEN}[1]${NC} เปิดอ่าน รายงานโครงการเว็บไซต์สอนภาษาจีน.md (รายงานเต็มเล่ม)"
        echo -e "  ${GREEN}[2]${NC} เปิดอ่าน PROJECT_BRIEF.md (รายละเอียดกลุ่มและบท)"
        echo -e "  ${GREEN}[3]${NC} เปิดอ่าน CHECKLIST.md (ตารางตรวจสอบก่อนส่งงาน)"
        echo -e "  ${GREEN}[4]${NC} เปิดอ่าน DEPLOYMENT_GUIDE.md (คู่มือการ deploy บน Server กลาง)"
        echo -e "  ${GREEN}[5]${NC} ย้อนกลับเมนูหลัก"
        echo "--------------------------------------------------------"
        read -p "เลือกคำสั่ง [1-5]: " doc_choice
        case $doc_choice in
            1) view_file_content "docs/reports/รายงานโครงการเว็บไซต์สอนภาษาจีน.md" "รายงานโครงการเว็บไซต์สอนภาษาจีน" ;;
            2) view_file_content "docs/project/brief.md" "PROJECT_BRIEF" ;;
            3) view_file_content "docs/project/checklist.md" "CHECKLIST" ;;
            4) view_file_content "docs/guides/deployment.md" "DEPLOYMENT_GUIDE" ;;
            5) return ;;
            *)
                echo -e "${RED}หมายเลขไม่ถูกต้อง${NC}"
                sleep 1
                ;;
        esac
    done
}

# Sub-menu for developer technical tools (Docker, local dev, backend, DB)
function manage_developer_technical_tools() {
    while true; do
        clear
        echo -e "${CYAN}${BOLD}=== เมนูเครื่องมือทางเทคนิค (Developer Console) ===${NC}"
        echo "--------------------------------------------------------"
        echo -e "  ${GREEN}[1]${NC} จัดการระบบ Docker (Docker Compose up/down/logs)"
        echo -e "  ${GREEN}[2]${NC} จำลองการรัน Frontend React แบบ Local"
        echo -e "  ${GREEN}[3]${NC} ตรวจสอบสถานะและ Endpoint ของ Backend API"
        echo -e "  ${GREEN}[4]${NC} ดูโครงสร้างและสคริปต์ของ Database"
        echo -e "  ${GREEN}[5]${NC} ย้อนกลับเมนูหน้าที่รับผิดชอบ"
        echo "--------------------------------------------------------"
        read -p "เลือกคำสั่ง [1-5]: " dev_choice
        case $dev_choice in
            1) manage_docker ;;
            2) work_frontend ;;
            3) work_backend ;;
            4) work_database ;;
            5) return ;;
            *)
                echo -e "${RED}หมายเลขไม่ถูกต้อง${NC}"
                sleep 1
                ;;
        esac
    done
}

# Workspace dashboard based on lesson group and role
function enter_role_workspace() {
    local g_idx="$1"
    local r_idx="$2"
    
    # Get group values
    eval "gnum=\$GROUP_NUM_$g_idx"
    eval "gtitle=\$GROUP_TITLE_$g_idx"
    eval "glesson=\$GROUP_LESSON_$g_idx"
    
    # Get role values
    eval "rowner=\$GROUP_ROLE_OWNER_${g_idx}_${r_idx}"
    eval "rname=\$GROUP_ROLE_UNIT_${g_idx}_${r_idx}"
    eval "rfile=\$GROUP_ROLE_FILE_${g_idx}_${r_idx}"
    eval "rfolder=\$GROUP_ROLE_FOLDER_${g_idx}_${r_idx}"
    
    while true; do
        clear_header
        echo -e "${CYAN}${BOLD}=== พื้นที่ทำงานสำหรับยูนิต: $rname ===${NC}"
        echo -e "กลุ่ม: ${YELLOW}กลุ่มที่ $gnum: $gtitle${NC}"
        echo -e "ผู้เข้าใช้งาน: ${GREEN}${BOLD}$rowner${NC}"
        echo "--------------------------------------------------------"
        echo -e "🔒 ${YELLOW}ระบบจำกัดสิทธิ์ (สิทธิ์ผู้ใช้ทั่วไป):${NC}"
        echo -e " - คุณสามารถแก้ไขและจัดการเฉพาะไฟล์ในความรับผิดชอบของตนเองเท่านั้น"
        echo -e " - รหัสบทเรียน: ${BLUE}$glesson${NC}"
        echo -e " - ไฟล์งานหลัก: ${BLUE}$rfile${NC}"
        echo -e " - โฟลเดอร์โค้ด: ${BLUE}$rfolder${NC}"
        echo "--------------------------------------------------------"
        echo -e "${BOLD}เลือกเมนูเพื่อเริ่มทำงาน:${NC}"
        echo -e "  ${GREEN}[1]${NC} 📝 เขียนรายงาน/แก้ไขงานเอกสารย่อย ($rfile)"
        echo -e "  ${GREEN}[2]${NC} 📂 เปิดโฟลเดอร์สำหรับพัฒนาโค้ด ($rfolder)"
        echo -e "  ${GREEN}[3]${NC} 📊 ดูข้อมูลบทเรียนนี้ในฐานข้อมูลปัจจุบัน (Live DB Data)"
        echo -e "  ${GREEN}[4]${NC} ↩️ ย้อนกลับไปเลือกผู้ใช้งาน"
        
        echo "--------------------------------------------------------"
        read -p "กรุณาใส่หมายเลข [1-4]: " choice
        
        # Validate choice
        if [[ ! "$choice" =~ ^[0-9]+$ ]]; then
            echo -e "${RED}กรุณาใส่เฉพาะตัวเลข${NC}"
            sleep 1
            continue
        fi
        
        if [ "$choice" -eq 1 ]; then
            edit_file_content "$rfile" "$rname"
        elif [ "$choice" -eq 2 ]; then
            open_code_folder "$rfolder"
        elif [ "$choice" -eq 3 ]; then
            show_db_data "$glesson"
        elif [ "$choice" -eq 4 ]; then
            return
        else
            echo -e "${RED}หมายเลขไม่ถูกต้อง กรุณาเลือกอีกครั้ง${NC}"
            sleep 1
        fi
    done
}

# Admin workspace dashboard (either Group Admin or Super Admin)
function enter_admin_workspace() {
    local g_idx="$1"
    local admin_name="$2"
    
    local is_super=0
    if [ "$g_idx" -eq -1 ]; then
        is_super=1
        local gtitle="ผู้ดูแลระบบกลาง (Super Admin)"
    else
        eval "gnum=\$GROUP_NUM_$g_idx"
        eval "gtitle=\$GROUP_TITLE_$g_idx"
        eval "glesson=\$GROUP_LESSON_$g_idx"
        eval "rcount=\$GROUP_ROLES_COUNT_$g_idx"
    fi
    
    while true; do
        clear_header
        if [ "$is_super" -eq 1 ]; then
            echo -e "${CYAN}${BOLD}=== คอนโซลผู้ดูแลระบบกลาง (Super Admin Console) ===${NC}"
            echo -e "ผู้เข้าใช้: ${RED}${BOLD}$admin_name${NC}"
        else
            echo -e "${CYAN}${BOLD}=== คอนโซลผู้ดูแลระบบประจำกลุ่ม (Group Admin Console) ===${NC}"
            echo -e "กลุ่มที่รับดูแล: ${YELLOW}กลุ่มที่ $gnum: $gtitle${NC}"
            echo -e "ผู้ดูแลระบบกลุ่ม: ${GREEN}${BOLD}$admin_name${NC}"
        fi
        echo "--------------------------------------------------------"
        echo -e "${BOLD}🔓 สิทธิ์การจัดการระดับผู้ดูแลระบบ:${NC}"
        echo -e " - สามารถเข้าถึงและจัดการระบบ Docker, API, DB และไฟล์ทุกยูนิตได้ทั้งหมด"
        echo "--------------------------------------------------------"
        echo -e "${BOLD}เลือกการทำงาน:${NC}"
        echo -e "  ${GREEN}[1]${NC} 📂 เปิดดู/แก้ไขเอกสารย่อยของสมาชิกคนใดก็ได้"
        echo -e "  ${GREEN}[2]${NC} 🐳 จัดการระบบ Docker (Docker Compose up/down/logs)"
        echo -e "  ${GREEN}[3]${NC} 💻 จำลองการรันระบบ Frontend React (apps/frontend)"
        echo -e "  ${GREEN}[4]${NC} 💻 เข้าทำงานส่วน Backend API (apps/backend)"
        echo -e "  ${GREEN}[5]${NC} 🗄️ เข้าทำงานส่วน Database Schema & Seed (database/init)"
        echo -e "  ${GREEN}[6]${NC} 📊 เรียกดูคลังข้อมูลปัจจุบันใน Database (Live DB Viewer)"
        echo -e "  ${GREEN}[7]${NC} ↩️ ย้อนกลับเมนูหลัก"
        echo "--------------------------------------------------------"
        read -p "กรุณาใส่หมายเลข [1-7]: " choice
        
        # Validate choice
        if [[ ! "$choice" =~ ^[0-9]+$ ]]; then
            echo -e "${RED}กรุณาใส่เฉพาะตัวเลข${NC}"
            sleep 1
            continue
        fi
        
        case $choice in
            1)
                local target_g_idx="$g_idx"
                if [ "$is_super" -eq 1 ]; then
                    clear_header
                    echo -e "${BOLD}เลือกกลุ่มบทเรียนที่ต้องการจัดการเอกสาร:${NC}"
                    for ((i=0; i<TOTAL_GROUPS; i++)); do
                        eval "t_gnum=\$GROUP_NUM_$i"
                        eval "t_gtitle=\$GROUP_TITLE_$i"
                        local d_idx=$((i + 1))
                        echo -e "  ${GREEN}[$d_idx]${NC} กลุ่มที่ $t_gnum: $t_gtitle"
                    done
                    echo -e "  ${GREEN}[$((TOTAL_GROUPS + 1))]${NC} ย้อนกลับ"
                    echo "--------------------------------------------------------"
                    read -p "เลือกหมายเลข [1-$((TOTAL_GROUPS + 1))]: " sg_choice
                    if [ "$sg_choice" -ge 1 ] && [ "$sg_choice" -le "$TOTAL_GROUPS" ]; then
                        target_g_idx=$((sg_choice - 1))
                    else
                        continue
                    fi
                fi
                
                # Show list of all units in the target group
                eval "t_gtitle=\$GROUP_TITLE_$target_g_idx"
                eval "t_rcount=\$GROUP_ROLES_COUNT_$target_g_idx"
                while true; do
                    clear_header
                    echo -e "${CYAN}${BOLD}=== จัดการเอกสารของ: $t_gtitle ===${NC}"
                    for ((k=0; k<t_rcount; k++)); do
                        eval "k_owner=\$GROUP_ROLE_OWNER_${target_g_idx}_${k}"
                        eval "k_unit=\$GROUP_ROLE_UNIT_${target_g_idx}_${k}"
                        eval "k_file=\$GROUP_ROLE_FILE_${target_g_idx}_${k}"
                        local d_kidx=$((k + 1))
                        echo -e "  ${GREEN}[$d_kidx]${NC} $k_unit (ผู้รับผิดชอบ: $k_owner) -> $k_file"
                    done
                    local back_kidx=$((t_rcount + 1))
                    echo -e "  ${GREEN}[$back_kidx]${NC} ย้อนกลับ"
                    echo "--------------------------------------------------------"
                    read -p "เลือกไฟล์ที่จะเปิดทำงาน [1-$back_kidx]: " k_choice
                    if [ "$k_choice" -ge 1 ] && [ "$k_choice" -le "$t_rcount" ]; then
                        local selected_k_idx=$((k_choice - 1))
                        eval "k_owner=\$GROUP_ROLE_OWNER_${target_g_idx}_${selected_k_idx}"
                        eval "k_unit=\$GROUP_ROLE_UNIT_${target_g_idx}_${selected_k_idx}"
                        eval "k_file=\$GROUP_ROLE_FILE_${target_g_idx}_${selected_k_idx}"
                        
                        # Temporarily back up variables
                        local old_owner="$rowner"
                        local old_unit="$rname"
                        rowner="$k_owner"
                        rname="$k_unit"
                        edit_file_content "$k_file" "$k_unit"
                        rowner="$old_owner"
                        rname="$old_unit"
                    elif [ "$k_choice" -eq "$back_kidx" ]; then
                        break
                    else
                        echo -e "${RED}หมายเลขไม่ถูกต้อง${NC}"
                        sleep 1
                    fi
                done
                ;;
            2) manage_docker ;;
            3) work_frontend ;;
            4) work_backend ;;
            5) work_database ;;
            6)
                local target_lesson=""
                if [ "$is_super" -eq 1 ]; then
                    clear_header
                    echo -e "${BOLD}เลือกบทเรียนที่ต้องการดูข้อมูลในคลัง:${NC}"
                    for ((i=0; i<TOTAL_GROUPS; i++)); do
                        eval "t_gnum=\$GROUP_NUM_$i"
                        eval "t_gtitle=\$GROUP_TITLE_$i"
                        eval "t_glesson=\$GROUP_LESSON_$i"
                        local d_idx=$((i + 1))
                        echo -e "  ${GREEN}[$d_idx]${NC} $t_gtitle ($t_glesson)"
                    done
                    echo -e "  ${GREEN}[$((TOTAL_GROUPS + 1))]${NC} ย้อนกลับ"
                    echo "--------------------------------------------------------"
                    read -p "เลือกหมายเลข [1-$((TOTAL_GROUPS + 1))]: " db_choice
                    if [ "$db_choice" -ge 1 ] && [ "$db_choice" -le "$TOTAL_GROUPS" ]; then
                        local sel_idx=$((db_choice - 1))
                        eval "target_lesson=\$GROUP_LESSON_$sel_idx"
                    else
                        continue
                    fi
                else
                    target_lesson="$glesson"
                fi
                
                if [ -n "$target_lesson" ]; then
                    show_db_data "$target_lesson"
                fi
                ;;
            7) return ;;
            *)
                echo -e "${RED}หมายเลขไม่ถูกต้อง กรุณาเลือกอีกครั้ง${NC}"
                sleep 1
                ;;
        esac
    done
}

# Menu Level 2: Role selection within a group
function choose_role_loop() {
    local g_idx="$1"
    eval "gnum=\$GROUP_NUM_$g_idx"
    eval "gtitle=\$GROUP_TITLE_$g_idx"
    eval "rcount=\$GROUP_ROLES_COUNT_$g_idx"
    
    while true; do
        clear_header
        echo -e "กลุ่มเป้าหมาย: ${YELLOW}กลุ่มที่ $gnum: $gtitle${NC}"
        echo "--------------------------------------------------------"
        echo -e "${BOLD}กรุณาเลือกชื่อของคุณเพื่อเข้าทำงาน (Access Control):${NC}"
        
        for ((j=0; j<rcount; j++)); do
            eval "rowner=\$GROUP_ROLE_OWNER_${g_idx}_${j}"
            eval "runit=\$GROUP_ROLE_UNIT_${g_idx}_${j}"
            local display_fidx=$((j + 1))
            echo -e "  ${GREEN}[$display_fidx]${NC} ${BOLD}$rowner${NC} ($runit)"
        done
        
        local back_idx=$((rcount + 1))
        echo -e "  ${GREEN}[$back_idx]${NC} ย้อนกลับเมนูหลัก"
        echo "--------------------------------------------------------"
        read -p "กรุณาใส่หมายเลข [1-$back_idx]: " choice
        
        # Validate choice
        if [[ ! "$choice" =~ ^[0-9]+$ ]]; then
            echo -e "${RED}กรุณาใส่เฉพาะตัวเลข${NC}"
            sleep 1
            continue
        fi
        
        if [ "$choice" -ge 1 ] && [ "$choice" -le "$rcount" ]; then
            local selected_role_idx=$((choice - 1))
            eval "runit=\$GROUP_ROLE_UNIT_${g_idx}_${selected_role_idx}"
            eval "rowner=\$GROUP_ROLE_OWNER_${g_idx}_${selected_role_idx}"
            
            # Check if this role is Admin
            if [[ "$runit" == *"แอดมิน"* ]] || [[ "$runit" == *"Admin"* ]]; then
                enter_admin_workspace "$g_idx" "$rowner"
            else
                enter_role_workspace "$g_idx" "$selected_role_idx"
            fi
        elif [ "$choice" -eq "$back_idx" ]; then
            return
        else
            echo -e "${RED}หมายเลขไม่ถูกต้อง กรุณาเลือกอีกครั้ง${NC}"
            sleep 1
        fi
    done
}

# Menu Level 1: Original technical menu loop
function original_menu_loop() {
    while true; do
        clear_header
        show_menu
        read -p "กรุณาใส่หมายเลข [1-7]: " choice
        case $choice in
            1) manage_docker ;;
            2) work_frontend ;;
            3) work_backend ;;
            4) work_database ;;
            5) work_docs ;;
            6) return ;; # Go back to select lesson group
            7)
                echo -e "${YELLOW}ขอให้สนุกกับการทำงาน! เจอกันใหม่ครับ (Bye!)${NC}"
                exit 0
                ;;
            *)
                echo -e "${RED}หมายเลขไม่ถูกต้อง กรุณาเลือกอีกครั้ง${NC}"
                sleep 1
                ;;
        esac
    done
}

# Function for selecting group loop
function select_group_loop() {
    while true; do
        clear_header
        echo -e "${BOLD}คุณอยู่กลุ่มไหน / ทำบทเรียนบทที่เท่าไหร่?${NC}"
        echo -e "${YELLOW}(ระบบจะดึงไฟล์งานและข้อมูลตามสิทธิ์ของแต่ละบุคคล)${NC}"
        echo "--------------------------------------------------------"
        
        # List all lesson groups loaded from GROUP_TASKS.md
        for ((i=0; i<TOTAL_GROUPS; i++)); do
            eval "gnum=\$GROUP_NUM_$i"
            eval "gtitle=\$GROUP_TITLE_$i"
            local display_idx=$((i + 1))
            echo -e "  ${GREEN}[$display_idx]${NC} กลุ่มที่ $gnum: $gtitle"
        done
        
        menu_idx=$((TOTAL_GROUPS + 1))
        exit_idx=$((TOTAL_GROUPS + 2))
        
        echo -e "  ${GREEN}[$menu_idx]${NC} เข้าใช้งานแบบผู้ดูแลระบบกลาง (Super Admin Console)"
        echo -e "  ${GREEN}[$exit_idx]${NC} ออกจากโปรแกรม (Exit)"
        echo "--------------------------------------------------------"
        
        read -p "กรุณาใส่หมายเลข [1-$exit_idx]: " choice
        
        # Validate choice
        if [[ ! "$choice" =~ ^[0-9]+$ ]]; then
            echo -e "${RED}กรุณาใส่เฉพาะตัวเลข${NC}"
            sleep 1
            continue
        fi
        
        if [ "$choice" -ge 1 ] && [ "$choice" -le "$TOTAL_GROUPS" ]; then
            selected_idx=$((choice - 1))
            choose_role_loop "$selected_idx"
        elif [ "$choice" -eq "$menu_idx" ]; then
            enter_admin_workspace -1 "Super Admin"
        elif [ "$choice" -eq "$exit_idx" ]; then
            echo -e "${YELLOW}ขอให้สนุกกับการทำงาน! เจอกันใหม่ครับ (Bye!)${NC}"
            exit 0
        else
            echo -e "${RED}หมายเลขไม่ถูกต้อง กรุณาเลือกอีกครั้ง${NC}"
            sleep 1
        fi
    done
}

# Handle command line arguments to bypass interactive menus
if [ -n "$1" ]; then
    SEARCH_NAME="$1"
    FOUND_GROUP=-1
    FOUND_ROLE=-1
    
    # 1. Check for Super Admin
    if [[ "$SEARCH_NAME" =~ ^(admin|super|superadmin|แอดมิน|ผู้ดูแลระบบกลาง)$ ]]; then
        enter_admin_workspace -1 "Super Admin"
        exit 0
    fi
    
    # 2. Search by owner name (exact match)
    for ((i=0; i<TOTAL_GROUPS; i++)); do
        eval "rcount=\$GROUP_ROLES_COUNT_$i"
        for ((j=0; j<rcount; j++)); do
            eval "owner=\$GROUP_ROLE_OWNER_${i}_${j}"
            if [ "$owner" = "$SEARCH_NAME" ]; then
                FOUND_GROUP=$i
                FOUND_ROLE=$j
                break 2
            fi
        done
    done
    
    # 3. Search by unit number/name (partial match like "1.1")
    if [ "$FOUND_GROUP" -eq -1 ]; then
        for ((i=0; i<TOTAL_GROUPS; i++)); do
            eval "rcount=\$GROUP_ROLES_COUNT_$i"
            for ((j=0; j<rcount; j++)); do
                eval "runit=\$GROUP_ROLE_UNIT_${i}_${j}"
                if [[ "$runit" == *"$SEARCH_NAME"* ]]; then
                    FOUND_GROUP=$i
                    FOUND_ROLE=$j
                    break 2
                fi
            done
        done
    fi
    
    # 4. Enter workspace if found
    if [ "$FOUND_GROUP" -ne -1 ]; then
        eval "runit=\$GROUP_ROLE_UNIT_${FOUND_GROUP}_${FOUND_ROLE}"
        eval "rowner=\$GROUP_ROLE_OWNER_${FOUND_GROUP}_${FOUND_ROLE}"
        
        # Check if role is Admin/แอดมิน
        if [[ "$runit" == *"แอดมิน"* ]] || [[ "$runit" == *"Admin"* ]]; then
            enter_admin_workspace "$FOUND_GROUP" "$rowner"
        else
            enter_role_workspace "$FOUND_GROUP" "$FOUND_ROLE"
        fi
        exit 0
    else
        echo -e "${RED}ไม่พบชื่อผู้ดูแลหรือยูนิตย่อย: '$SEARCH_NAME'${NC}"
        echo -e "กรุณากรอกชื่อหรือยูนิตให้ถูกต้องตามใน GROUP_TASKS.md (เช่น: อุ้ม, พี, แอด, 1.1, 1.2 เป็นต้น)"
        exit 1
    fi
fi

# ==============================================================================
# ถ้าไม่มี argument → ถามชื่อเล่น แล้วเข้าพื้นที่ทำงานตรงเลย
# ==============================================================================

function _search_and_enter_by_name() {
    local SEARCH_NAME="$1"
    local FOUND_GROUP=-1
    local FOUND_ROLE=-1

    # ค้นหาชื่อตรงก่อน
    for ((i=0; i<TOTAL_GROUPS; i++)); do
        eval "rcount=\$GROUP_ROLES_COUNT_$i"
        for ((j=0; j<rcount; j++)); do
            eval "owner=\$GROUP_ROLE_OWNER_${i}_${j}"
            if [ "$owner" = "$SEARCH_NAME" ]; then
                FOUND_GROUP=$i; FOUND_ROLE=$j; break 2
            fi
        done
    done

    # ถ้ายังไม่เจอ ลองค้นแบบ partial (เลขยูนิต เช่น 1.1)
    if [ "$FOUND_GROUP" -eq -1 ]; then
        for ((i=0; i<TOTAL_GROUPS; i++)); do
            eval "rcount=\$GROUP_ROLES_COUNT_$i"
            for ((j=0; j<rcount; j++)); do
                eval "runit=\$GROUP_ROLE_UNIT_${i}_${j}"
                if [[ "$runit" == *"$SEARCH_NAME"* ]]; then
                    FOUND_GROUP=$i; FOUND_ROLE=$j; break 2
                fi
            done
        done
    fi

    if [ "$FOUND_GROUP" -eq -1 ]; then
        echo -e "${RED}ไม่พบชื่อ \"$SEARCH_NAME\" ในระบบ${NC}"
        echo -e "ตรวจสอบชื่อใน ${BLUE}GROUP_TASKS.md${NC} แล้วลองใหม่ครับ"
        echo ""
        return 1
    fi

    eval "auto_runit=\$GROUP_ROLE_UNIT_${FOUND_GROUP}_${FOUND_ROLE}"
    eval "auto_rfile=\$GROUP_ROLE_FILE_${FOUND_GROUP}_${FOUND_ROLE}"
    eval "auto_rfolder=\$GROUP_ROLE_FOLDER_${FOUND_GROUP}_${FOUND_ROLE}"
    eval "auto_gnum=\$GROUP_NUM_${FOUND_GROUP}"
    eval "auto_gtitle=\$GROUP_TITLE_${FOUND_GROUP}"
    eval "auto_glesson=\$GROUP_LESSON_${FOUND_GROUP}"
    eval "auto_rowner=\$GROUP_ROLE_OWNER_${FOUND_GROUP}_${FOUND_ROLE}"

    # ตัด "บทที่ X " ออกจากหัวข้อ เพื่อไม่ให้ซ้ำกับหมายเลขกลุ่ม
    local auto_gtitle_clean
    auto_gtitle_clean=$(echo "$auto_gtitle" | sed 's/^บทที่ [0-9]* //')

    # ถ้าเป็น Admin ส่งไปหน้า admin แทน
    if [[ "$auto_runit" == *"แอดมิน"* ]] || [[ "$auto_runit" == *"Admin"* ]]; then
        enter_admin_workspace "$FOUND_GROUP" "$auto_rowner"
        return 0
    fi

    # ===== ถามยืนยันตัวตนก่อนเข้า =====
    clear
    echo -e "${CYAN}${BOLD}"
    echo "========================================================"
    echo "      CHINA-V2 MULTI-GROUP WORKSPACE ASSISTANT CLI      "
    echo "========================================================"
    echo -e "${NC}"
    echo -e " พบข้อมูลในระบบ:"
    echo -e "   👤 ชื่อ:    ${BOLD}$auto_rowner${NC}"
    echo -e "   🏫 กลุ่ม:   กลุ่มที่ $auto_gnum — $auto_gtitle_clean"
    echo -e "   📌 ยูนิต:  $auto_runit"
    echo "--------------------------------------------------------"
    read -p " ✅ ใช่คุณ ${BOLD}$auto_rowner${NC} มั้ย? [Y/n]: " confirm
    confirm="${confirm:-Y}"

    if [[ "$confirm" =~ ^[Nn] ]]; then
        echo -e "${YELLOW}โอเค กลับไปเลือกชื่อใหม่นะครับ${NC}"
        sleep 1
        return 2  # code 2 = ให้ถามชื่อใหม่โดยไม่แสดง error
    fi

    # Quick Menu หลังยืนยันแล้ว
    while true; do
        clear
        echo -e "${CYAN}${BOLD}"
        echo "========================================================"
        echo "      CHINA-V2 MULTI-GROUP WORKSPACE ASSISTANT CLI      "
        echo "========================================================"
        echo -e "${NC}"
        echo -e " ${GREEN}${BOLD}👋 สวัสดี $auto_rowner!${NC}"
        echo -e " 🏫 กลุ่มที่ $auto_gnum — $auto_gtitle_clean"
        echo -e " 📌 ยูนิตของคุณ: ${BOLD}$auto_runit${NC}"
        echo -e " 📄 ไฟล์รายงาน: ${BLUE}$auto_rfile${NC}"
        echo -e " 💻 โฟลเดอร์โค้ด: ${BLUE}$auto_rfolder${NC}"
        echo "--------------------------------------------------------"
        echo -e "${BOLD}เลือกสิ่งที่ต้องการทำ:${NC}"
        echo -e "  ${GREEN}[1]${NC} 📝 เขียน/แก้ไขไฟล์รายงานยูนิตย่อย"
        echo -e "  ${GREEN}[2]${NC} 💻 เปิดโฟลเดอร์เขียนโค้ด React"
        echo -e "  ${GREEN}[3]${NC} 📊 ดูข้อมูลบทเรียนใน Database"
        echo -e "  ${GREEN}[4]${NC} 🔧 เครื่องมือนักพัฒนา (Docker / API)"
        echo -e "  ${GREEN}[5]${NC} 📚 อ่านเอกสารโครงการ"
        echo -e "  ${GREEN}[6]${NC} 🔄 เปลี่ยนชื่อผู้ใช้งาน"
        echo -e "  ${GREEN}[7]${NC} ❌ ออกจากโปรแกรม"
        echo "--------------------------------------------------------"
        read -p "กรุณาใส่หมายเลข [1-7]: " quick_choice

        case $quick_choice in
            1)
                rowner="$auto_rowner"
                rname="$auto_runit"
                edit_file_content "$auto_rfile" "$auto_runit"
                ;;
            2)
                rowner="$auto_rowner"
                rname="$auto_runit"
                open_code_folder "$auto_rfolder"
                ;;
            3)
                show_db_data "$auto_glesson"
                ;;
            4)
                manage_developer_technical_tools
                ;;
            5)
                work_docs
                ;;
            6)
                return 2  # กลับไปถามชื่อใหม่
                ;;
            7)
                echo -e "${YELLOW}ขอให้สนุกกับการทำงาน! เจอกันใหม่ครับ (Bye!)${NC}"
                exit 0
                ;;
            *)
                echo -e "${RED}หมายเลขไม่ถูกต้อง${NC}"
                sleep 1
                ;;
        esac
    done
}

# ==============================================================================
# จุดเริ่มต้น: ถามชื่อเล่น หรือรับ arg โดยตรง
# ==============================================================================
while true; do
    if [ -z "$1" ]; then
        # ไม่มี arg → แสดงหน้าต้อนรับแล้วถามชื่อ
        clear
        echo -e "${CYAN}${BOLD}"
        echo "========================================================"
        echo "      CHINA-V2 MULTI-GROUP WORKSPACE ASSISTANT CLI      "
        echo "========================================================"
        echo -e "${NC}"
        echo -e " ยินดีต้อนรับสู่ระบบจัดการงานกลุ่มบทเรียนภาษาจีน"
        echo ""

        # แสดงรายชื่อทุกคนให้เห็น
        echo -e "${BOLD} รายชื่อสมาชิกทั้งหมด:${NC}"
        for ((i=0; i<TOTAL_GROUPS; i++)); do
            eval "gnum=\$GROUP_NUM_$i"
            eval "rcount=\$GROUP_ROLES_COUNT_$i"
            printf "  กลุ่ม %s: " "$gnum"
            names=""
            for ((j=0; j<rcount; j++)); do
                eval "owner=\$GROUP_ROLE_OWNER_${i}_${j}"
                if [ -n "$names" ]; then names="$names, "; fi
                names="$names${owner}"
            done
            echo "$names"
        done

        echo ""
        echo "--------------------------------------------------------"
        read -p " 👉 พิมพ์ชื่อเล่นของคุณ (หรือ 'admin'): " INPUT_NAME
        echo ""
    else
        INPUT_NAME="$1"
    fi

    # ตรวจ Super Admin
    if [[ "$INPUT_NAME" =~ ^(admin|super|superadmin|แอดมิน|ผู้ดูแลระบบกลาง)$ ]]; then
        enter_admin_workspace -1 "Super Admin"
        if [ -n "$1" ]; then exit 0; fi
        continue
    fi

    # ค้นหาชื่อและเข้า workspace
    _search_and_enter_by_name "$INPUT_NAME"
    STATUS=$?

    # ถ้ามี arg และสำเร็จ → exit
    if [ -n "$1" ]; then
        exit $STATUS
    fi

    # STATUS: 0=success, 1=ไม่เจอชื่อ(แสดง error), 2=user กด N(ถามใหม่เงียบๆ)
    if [ "$STATUS" -eq 1 ]; then
        read -p "กด Enter เพื่อลองใหม่..." _tmp
    fi
    # STATUS 2 หรือ 0 → วนถามชื่อใหม่เลย ไม่ต้องกด Enter
done
