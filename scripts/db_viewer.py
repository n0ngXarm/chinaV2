import sys
import json
import urllib.request

if len(sys.argv) < 2:
    print("Error: Missing lesson ID")
    sys.exit(1)

lesson_id = sys.argv[1]
url = f"http://localhost:5101/api/lessons/{lesson_id}"

# Colors
CYAN = '\033[0;36m'
GREEN = '\033[0;32m'
YELLOW = '\033[0;33m'
MAGENTA = '\033[0;35m'
BOLD = '\033[1m'
NC = '\033[0m'

try:
    with urllib.request.urlopen(url) as response:
        if response.status == 200:
            data = json.loads(response.read().decode('utf-8'))
            
            print(f"\n{CYAN}{BOLD}========================================================{NC}")
            print(f"  {BOLD}ข้อมูลบทเรียน: {data.get('title', '')} ({data.get('code', '')}){NC}")
            print(f"  คำอธิบาย: {data.get('description', '')}")
            print(f"  ธีมระบบ: {data.get('theme', '')}")
            print(f"{CYAN}{BOLD}========================================================{NC}\n")
            
            # Vocabulary
            print(f"{GREEN}{BOLD}📚 คำศัพท์ (Vocabulary):{NC}")
            vocab = data.get('vocabulary', [])
            if vocab:
                print(f"{'ตัวจีน (Hanzi)':<15} | {'พินอิน (Pinyin)':<20} | {'คำแปล (Thai)':<20}")
                print("-" * 65)
                for item in vocab:
                    print(f"{item.get('hanzi', ''):<15} | {item.get('pinyin', ''):<20} | {item.get('thai', ''):<20}")
            else:
                print("  (ไม่มีข้อมูลคำศัพท์)")
            print("\n")
            
            # Grammar
            print(f"{YELLOW}{BOLD}📝 ไวยากรณ์ (Grammar Points):{NC}")
            grammar = data.get('grammar', [])
            if grammar:
                for idx, item in enumerate(grammar):
                    print(f"  {idx+1}. โครงสร้าง: {item.get('pattern', '')}")
                    print(f"     คำอธิบาย: {item.get('explanation', '')}")
                    print(f"     ตัวอย่าง: {item.get('example', '')}")
                    print("-" * 50)
            else:
                print("  (ไม่มีข้อมูลไวยากรณ์)")
            print("\n")
            
            # Dialogues
            print(f"{MAGENTA}{BOLD}💬 บทสนทนา (Dialogues):{NC}")
            dialogues = data.get('dialogues', [])
            if dialogues:
                for item in dialogues:
                    speaker = item.get('speaker', '')
                    print(f"  {speaker}: {item.get('hanzi', '')}")
                    print(f"     ({item.get('pinyin', '')} - {item.get('thai', '')})")
            else:
                print("  (ไม่มีข้อมูลบทสนทนา)")
            print("\n")
            
            # Quiz
            print(f"{CYAN}{BOLD}❓ แบบทดสอบ (Quiz Questions):{NC}")
            quiz = data.get('quiz', [])
            if quiz:
                for idx, q in enumerate(quiz):
                    print(f"  ข้อ {idx+1}: {q.get('question', '')}")
                    for opt in q.get('options', []):
                        correct_marker = "✓" if opt.get('is_correct') else " "
                        print(f"    [{correct_marker}] {opt.get('label', '')}")
            else:
                print("  (ไม่มีข้อมูลแบบทดสอบ)")
            print("\n")
            
        else:
            print(f"Error: API returned status code {response.status}")
except Exception as e:
    print(f"Error connecting to API: {e}")
    print("กรุณาตรวจสอบว่า Backend API เปิดใช้งานอยู่ (docker compose up -d)")
