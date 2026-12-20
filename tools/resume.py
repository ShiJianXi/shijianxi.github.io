"""Build the one-page public resume using ReportLab and local Calibri fonts."""
from pathlib import Path
from reportlab.pdfgen.canvas import Canvas
from reportlab.lib.pagesizes import A4
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.lib.colors import HexColor
from reportlab.lib.utils import simpleSplit

root = Path(__file__).resolve().parent.parent
for name, file in [('Regular', 'calibri'), ('Bold', 'calibrib')]:
    pdfmetrics.registerFont(TTFont(name, 'C:/Windows/Fonts/' + file + '.ttf'))
pdf = Canvas(str(root / 'public/JianXi-Shi-Resume.pdf'), pagesize=A4)
pdf.setTitle('JianXi Shi | Software Engineer')
pdf.setAuthor('JianXi Shi')
w, h = A4
left, right, y = 38, w-38, h-48
ink, text, blue = '#101e36', '#253852', '#154fc7'
def label(s, x=left, size=10.6, font='Regular', color=text, href=None):
    pdf.setFont(font,size)
    pdf.setFillColor(HexColor(color))
    pdf.drawString(x,y,s)
    end = x + pdfmetrics.stringWidth(s,font,size)
    if href:
        pdf.linkURL(href, (x,y-2,end,y+size), relative=0)
    return end
def section(title):
    global y
    y-=14
    label(title.upper(),size=10.8,font='Bold',color=blue)
    pdf.setStrokeColor(HexColor('#ced8e7'))
    pdf.line(left,y-5,right,y-5)
    y-=20
def row(title, time='', href=None):
    global y
    label(title,size=11.6,font='Bold',color=blue if href else ink,href=href)
    label(time,right-pdfmetrics.stringWidth(time,'Regular',10.3),10.3)
    y-=16
def line(s, bullet=False):
    global y
    if bullet: label('•',left+2,color=blue)
    for chunk in simpleSplit(s, 'Regular', 10.6, right-left-(13 if bullet else 0)):
        label(chunk,left+13 if bullet else left)
        y-=13.8
    y-=2
label('JianXi Shi',size=26,font='Bold',color=ink)
label('Software Engineer',left+131,15,'Bold',blue)
y-=19
x=label('Singapore     ')
for item, url in [('shijianxi99@gmail.com','mailto:shijianxi99@gmail.com'),('github.com/ShiJianXi','https://github.com/ShiJianXi'),('linkedin.com/in/shijianxi','https://www.linkedin.com/in/shijianxi/')]:
    x=label(item,x,color=blue,href=url)+17
y-=14
section('Experience')
row('Software Engineer, Part-time  /  BIT Consulting (mymediset)', 'May 2026 – Present')
line('Built an evaluation system with Braintrust to catch AI agent regressions in CI and score live sessions.',True)
line('Connected Jira issues to pull requests through GitHub Actions and built review, approval and cost tracking for coding agents working on individual issues.',True)
line('Exposed SAP CAP services as tools so users could complete existing workflows through chat. Added evaluations for each new capability.',True)
y-=6
row('Teaching Assistant  /  National University of Singapore','Jan 2026 – May 2026')
line('Led CS2103T software engineering tutorials for 10 undergraduates and helped teams resolve implementation and collaboration issues.',True)
y-=6
row('Software Engineering Intern  /  BIT Consulting (mymediset)','May 2025 – Nov 2025')
line('Built and open-sourced the SAP AI Core provider for the Vercel AI SDK, adopted by multiple teams and OpenCode.',True)
line('Developed extraction and validation for handwritten and printed receipts and GS1 barcodes.',True)
line('Enabled local testing against cloud services without redeploying the application.',True)
line('Built a support portal with a retrieval-augmented chatbot and automated the conversion of user feedback into Jira tickets.',True)
section('Selected projects')
row('IntraValue   /   Next.js, TypeScript, Cloudflare Workers, D1, R2','Jul 2026 – Present','https://intravalue.shijianxi99.workers.dev/')
line('Built a stock research platform that traces valuation inputs back to SEC filings, checks whether each model fits the available evidence and explains when it cannot produce an estimate.')
y-=3
row('ParkCastSG   /   React, FastAPI, PostgreSQL, LightGBM, AWS','Feb 2026 – May 2026','https://github.com/gekjunxu/parkcastsg1/commit/25bbd4d8855c8150130aae1c4e09b53ec5f63342')
line('Built the map explorer and prediction API for a Singapore parking app. Combined live availability and prices with 15, 30 and 60-minute forecasts for HDB carparks in the original team project.')
y-=3
row('RafflesGo   /   React, Fastify, Firebase','Jan 2026 – May 2026','https://github.com/CS3213-2026-spring/rafflesgo-group-11')
line('Implemented sighting reports, survey management and offline survey access for a langur conservation programme. Organisers selected our team as one of three out of eleven to continue development.')
y-=3
row('Eventify   /   Flutter, Dart, Firebase, Firestore','May 2024 – Aug 2024','https://github.com/ShiJianXi/Eventify')
line('Built an event discovery app with real-time updates and direct messaging for NUS Orbital (Project Gemini).')
section('Education')
row('National University of Singapore','Aug 2023 – Dec 2026')
line('Bachelor of Computing in Computer Science, Honours (Distinction)')
line('CS2103/T Software Engineering Student Mentor')
section('Technical skills')
def skills(group, items):
    global y
    label(group,font='Bold',color=ink)
    label(items,left+78)
    y-=15
skills('Languages','TypeScript, JavaScript, Python, Java, SQL, Dart, C')
skills('Frameworks','React, Next.js, Node.js, FastAPI, Fastify, Flutter, Vercel AI SDK')
skills('Infrastructure','AWS, Cloudflare, Cloud Foundry, PostgreSQL, Firebase, GitHub Actions, Braintrust')
section('Recognition')
line('The Lee Kuan Yew Award for Outstanding Normal Course Student')
print('Bottom margin',y)
assert y > 9
pdf.save()
