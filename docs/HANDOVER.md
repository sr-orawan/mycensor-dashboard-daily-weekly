# Handover Notes — Mycensor Payment Summary Dashboard

วันที่: 26 กุมภาพันธ์ 2569  
ไฟล์หลัก: `ai_studio_code.html`

---

## GAS Endpoint ปัจจุบัน

URL เดียวสำหรับทั้งสอง tab:
```
https://script.google.com/macros/s/AKfycby9-mKXsHOfFDY1u70TR8xTEMPmlRjuqobulP1D0RnckPevWnBn1yqe2nphV1Zc7dy9/exec
```

| Variable | URL | Sheet |
|---|---|---|
| `urlPaymentSummary` | `...exec?t=<ts>` | Payment Summary |
| `urlCreditUsageDetail` | `...exec?sheet=credit&t=<ts>` | รายละเอียดยอดใช้งาน Credit Terms |

GAS script ใช้ `?sheet=credit` เป็น shorthand — ถ้าไม่มี parameter จะ default ไปที่ Payment Summary

---

## รูปแบบข้อมูลที่ GAS ส่งกลับ

### Payment Summary (`urlPaymentSummary`)
```json
{ "date": "05/01/2025", "pre": 0, "post": 1, "cutdown": 0, "reply": 9,
  "qr_code": 1, "credit_card": 0, "total_qr_credit": 1040,
  "credit_terms": 0, "grand_total": 1040 }
```

### Credit Terms (`urlCreditUsageDetail?sheet=credit`)
```json
{ "date": "07/01/2025", "agency": "ชื่อ Agency", "pre": 0, "post": 1,
  "cutdown": 0, "amount": 1500 }
```

> รูปแบบวันที่: `MM/dd/yyyy` (เช่น `05/01/2025` = 1 พฤษภาคม 2025)

---

## โครงสร้าง Google Sheet (Credit Terms)

| Column | ชื่อ | หมายเหตุ |
|---|---|---|
| col0 | (ว่าง) | — |
| col1 | DATE | Date object จาก GAS, ส่งเป็น `MM/dd/yyyy` string |
| col2 | Agency | ชื่อ agency (row ที่เป็น date header จะมี col2 ว่าง) |
| col3 | PRE | จำนวน pre-sensor |
| col4 | POST | จำนวน post-sensor |
| col5 | Cutdown | จำนวน cutdown |
| col6 | ยอดใช้งาน Credit Terms (บาท) | ยอดเงิน |

---

## สิ่งที่แก้ไขไปแล้ว

### 1. เปลี่ยน GAS endpoint ใหม่ (Google Sheet ไฟล์ใหม่)

- `urlMain` → เปลี่ยนชื่อเป็น `urlPaymentSummary`
- `urlCredit` → เปลี่ยนชื่อเป็น `urlCreditUsageDetail`
- ทั้งสองชี้ไปที่ URL เดียวกัน แยกด้วย `?sheet=credit`

### 2. แก้ date parsing — `MM/dd/yyyy` format

GAS ใหม่ส่งวันที่เป็น `MM/dd/yyyy` (เดิมเป็น `dd/mm/yyyy`)  
แก้ใน `processData()` และ `parseDateFix()`:

```js
// เดิม (dd/mm/yyyy)
new Date(parts[3], parts[2]-1, parts[1])

// ใหม่ (MM/dd/yyyy)
new Date(parseInt(parts[3]), parseInt(parts[1])-1, parseInt(parts[2]))
```

### 3. Simplify `normalizeCreditData()` — ลบ `findVal`

GAS ใหม่ส่ง clean keys ตรงๆ: `date`, `agency`, `pre`, `post`, `cutdown`, `amount`  
ไม่ต้องใช้ `findVal` case-insensitive search อีกต่อไป ใช้ `item.pre`, `item.agency` ฯลฯ ได้เลย

### 4. ลบ debug logging ทั้งหมด

`[DEBUG]` console.log ทุกบรรทัดถูกลบออกแล้ว

---

## จุดสำคัญที่ควรรู้ก่อนแก้โค้ด

### โครงสร้างข้อมูล 2 แท็บ

| | Tab 1: ภาพรวมรายได้ | Tab 2: Credit Terms |
|---|---|---|
| GAS Variable | `urlPaymentSummary` | `urlCreditUsageDetail` |
| GAS Parameter | ไม่มี | `?sheet=credit` |
| Parse function | `processData()` | `normalizeCreditData()` |
| Field access | `row.pre`, `row.post` ฯลฯ | `item.pre`, `item.agency` ฯลฯ |
| Data start | ทุกวันที่มีข้อมูล | กรกฎาคม 2568 เป็นต้นไป |

### ข้อมูล Credit Terms เริ่มจาก กรกฎาคม 2568 เท่านั้น

rows ก่อนหน้านี้ถูก filter ออกโดย design — ไม่ใช่ bug

---

## captureScreen — ข้อควรรู้

- ปุ่ม Capture ใช้ `html2canvas` v1.4.1 capture `#capture-area`
- สาเหตุที่รูปสีซีดในเวอร์ชันเก่า: มีการ set `element.style.background = "#fff"` ก่อน capture ทำให้ background ของ capture area เป็นขาว KPI card gradients ดูซีด — แก้โดยลบบรรทัดนั้นออกและใช้ `backgroundColor: '#F5F7FA'` ใน html2canvas options แทน
- ก่อน capture จะ inject `<style>` ชั่วคราวเพื่อ disable animation/transition แล้ว remove ออกทันทีหลัง capture เสร็จ
- ซ่อน `.tabs-nav` ระหว่าง capture แล้ว restore กลับ

---

## ปัญหาที่ยังเปิดอยู่

ไม่มี — ทุกอย่างทำงานถูกต้องแล้ว
