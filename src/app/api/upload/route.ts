// src/app/api/upload/route.ts

import { NextRequest, NextResponse } from "next/server"
import { UTApi } from "uploadthing/server"

const utapi = new UTApi()

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData()
    const files = formData.getAll("files") as File[]

    if (!files || files.length === 0) {
      return NextResponse.json({ error: "Tidak ada file yang dikirim" }, { status: 400 })
    }

    // Validasi tipe & ukuran
    for (const file of files) {
      const validType =
        file.type === "application/pdf" ||
        file.type === "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
      if (!validType) {
        return NextResponse.json({ error: `${file.name}: harus PDF atau DOCX` }, { status: 400 })
      }
      if (file.size > 12 * 1024 * 1024) {
        return NextResponse.json({ error: `${file.name}: melebihi batas 12MB` }, { status: 400 })
      }
    }

    const uploaded = await utapi.uploadFiles(files)

    const urls = uploaded
      .filter(r => r.data?.url)
      .map(r => r.data!.url)

    if (urls.length === 0) {
      return NextResponse.json({ error: "Upload ke storage gagal" }, { status: 500 })
    }

    return NextResponse.json({ urls })
  } catch (error) {
    console.error("[POST /api/upload]", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}