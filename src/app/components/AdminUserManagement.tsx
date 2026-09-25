tsx
import { useState, useEffect, useRef, useCallback } from "react";
import { API_BASE_URL } from "../../apiConfig";
import * as XLSX from "xlsx";
import {
  Search,
  Filter,
  UserPlus,
  MoreVertical,
  Edit,
  Trash2,
  Mail,
  Upload,
  X,
  FileSpreadsheet,
  CheckCircle2,
  AlertCircle,
  ChevronRight,
  Users,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/app/components/ui/card";
import { Badge } from "@/app/components/ui/badge";
import { Button } from "@/app/components/ui/button";
import { Input } from "@/app/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/app/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/app/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuLabel,
} from "@/app/components/ui/dropdown-menu";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/app/components/ui/alert-dialog";

// ─── Types ────────────────────────────────────────────────────────────────────
interface Student {
  id?: string | number;
  name: string;
  email: string;
  enrolledClass: string;
  enrolled_class?: string;
  status: string;
}

interface PreviewStudent {
  name: string;
  email: string;
  enrolledClass: string;
  status: string;
  _valid: boolean;
  _error?: string;
}

// ─── Helpers ──────────────────────────────────────────────────────────────────
const getStatusBadge = (status: string) => {
  switch (status) {
    case "active":
      return (
        <Badge className="bg-green-100 text-green-700 hover:bg-green-100 border-0">
          Active
        </Badge>
      );
    case "inactive":
      return (
        <Badge className="bg-gray-100 text-gray-700 hover:bg-gray-100 border-0">
          Inactive
        </Badge>
      );
    case "pending":
      return (
        <Badge className="bg-yellow-100 text-yellow-700 hover:bg-yellow-100 border-0">
          Pending
        </Badge>
      );
    default:
      return (
        <Badge className="bg-gray-100 text-gray-500 hover:bg-gray-100 border-0">
          {status || "Unknown"}
        </Badge>
      );
  }
};

const normalizeStatus = (val: string): string => {
  const v = (val || "").toString().toLowerCase().trim();
  if (["active", "inactive", "pending"].includes(v)) return v;
  return "active";
};

const normalizeClass = (val: string): string => {
  const raw = (val || "").toString().trim();
  if (!raw) return "Grade 10";
  const withoutGrade = raw.replace(/^grade[\s-]*/i, "").trim();
  const match = withoutGrade.match(/^(\d+)/);
  if (match) {
    return `Grade ${match[1]}`;
  }
  return raw;
};

// ─── Excel Upload Modal ───────────────────────────────────────────────────────
interface ExcelUploadModalProps {
  onClose: () => void;
  onSuccess: () => void;
  apiBase: string;
  existingRecords: Student[]; // Passed in to check for duplicates
}

function ExcelUploadModal({ onClose, onSuccess, apiBase, existingRecords }: ExcelUploadModalProps) {
  const [step, setStep] = useState<"drop" | "preview" | "uploading" | "done">("drop");
  const [isDragging, setIsDragging] = useState(false);
  const [previewData, setPreviewData] = useState<PreviewStudent[]>([]);
  const [fileName, setFileName] = useState("");
  const [progress, setProgress] = useState(0);
  const [uploadResults, setUploadResults] = useState({ success: 0, failed: 0 });
  const fileInputRef = useRef<HTMLInputElement>(null);

  const parseFile = useCallback((file: File) => {
    if (!file) return;
    setFileName(file.name);
    const reader = new FileReader();
    reader.onload = (e: ProgressEvent<FileReader>) => {
      try {
        const data = new Uint8Array(e.target!.result as ArrayBuffer);
        const workbook = XLSX.read(data, { type: "array" });
        const sheetName = workbook.SheetNames[0];
        const worksheet = workbook.Sheets[sheetName];
        const jsonData: Record<string, unknown>[] = XLSX.utils.sheet_to_json(worksheet);

        // Sets to track duplicates WITHIN the currently uploaded file
        const seenEmails = new Set<string>();
        const seenNames = new Set<string>();

        const parsed: PreviewStudent[] = jsonData.map((row) => {
          const name = String(row.name || row.Name || row.NAME || "").trim();
          const email = String(row.email || row.Email || row.EMAIL || "").trim();
          const enrolledClass = normalizeClass(
            String(
              row.class || row.Class || row.CLASS ||
              row.enrolledClass || row.EnrolledClass || row.enrolled_class ||
              "10-A"
            ).trim()
          );
          const status = normalizeStatus(
            String(row.status || row.Status || row.STATUS || "active")
          );

          const errors: string[] = [];

          // 1. Check Name
          if (!name) {
            errors.push("Name missing");
          } else {
            const nameLower = name.toLowerCase();
            const existsInDB = existingRecords.some((r) => r.name.toLowerCase() === nameLower);
            
            if (existsInDB) errors.push("Name already exists in system");
            else if (seenNames.has(nameLower)) errors.push("Duplicate name in this file");
            
            seenNames.add(nameLower);
          }

          // 2. Check Email
          if (!email) {
            errors.push("Email missing");
          } else {
            const emailLower = email.toLowerCase();
            const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailLower);
            
            if (!emailValid) {
              errors.push("Invalid email format");
            } else {
              const existsInDB = existingRecords.some((r) => r.email.toLowerCase() === emailLower);
              
              if (existsInDB) errors.push("Email already registered");
              else if (seenEmails.has(emailLower)) errors.push("Duplicate email in this file");
              
              seenEmails.add(emailLower);
            }
          }

          const valid = errors.length === 0;

          return { name, email, enrolledClass, status, _valid: valid, _error: errors.join(" | ") || undefined };
        });

        setPreviewData(parsed);
        setStep("preview");
      } catch {
        alert("Could not read the file. Please make sure it's a valid Excel or CSV file.");
      }
    };
    reader.readAsArrayBuffer(file);
  }, [existingRecords]); // added existingRecords as dependency

  const onDragOver = (e: React.DragEvent) => { e.preventDefault(); setIsDragging(true); };
  const onDragLeave = (e: React.DragEvent) => { e.preventDefault(); setIsDragging(false); };
  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) parseFile(file);
  };

  const validRows = previewData.filter((r) => r._valid);
  const invalidRows = previewData.filter((r) => !r._valid);

  const handleUpload = async () => {
    setStep("uploading");
    setProgress(0);
    let success = 0;
    let failed = 0;
    for (let i = 0; i < validRows.length; i++) {
      const student = validRows[i];
      try {
        const res = await fetch(`${apiBase}/students`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name: student.name, email: student.email, enrolledClass: student.enrolledClass, status: student.status }),
        });
        if (res.ok) success++; else failed++;
      } catch { failed++; }
      setProgress(Math.round(((i + 1) / validRows.length) * 100));
    }
    setUploadResults({ success, failed });
    setStep("done");
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ backgroundColor: "rgba(0,0,0,0.6)", backdropFilter: "blur(4px)" }}
    >
      <div
        className="bg-white rounded-2xl shadow-2xl w-full overflow-hidden"
        style={{ maxWidth: step === "preview" ? "900px" : "560px", maxHeight: "90vh" }}
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-lg bg-blue-600 flex items-center justify-center">
              <FileSpreadsheet className="h-5 w-5 text-white" />
            </div>
            <div>
              <h2 className="font-semibold text-gray-900 text-base leading-tight">Import Students from Excel</h2>
              <p className="text-xs text-gray-500">
                {step === "drop" && "Upload a .xlsx, .xls, or .csv file"}
                {step === "preview" && `${previewData.length} rows detected in "${fileName}"`}
                {step === "uploading" && `Uploading ${validRows.length} students…`}
                {step === "done" && "Import complete"}
              </p>
            </div>
          </div>
          <button onClick={onClose} className="h-8 w-8 rounded-full flex items-center justify-center text-gray-400 hover:bg-gray-100 hover:text-gray-600 transition-colors">
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Steps Indicator */}
        <div className="px-6 py-3 bg-gray-50 border-b border-gray-100 flex items-center gap-2 text-xs text-gray-500">
          <span className={step === "drop" ? "text-blue-600 font-semibold" : "text-gray-400"}>1. Upload File</span>
          <ChevronRight className="h-3 w-3" />
          <span className={step === "preview" ? "text-blue-600 font-semibold" : "text-gray-400"}>2. Preview Data</span>
          <ChevronRight className="h-3 w-3" />
          <span className={step === "uploading" || step === "done" ? "text-blue-600 font-semibold" : "text-gray-400"}>3. Import</span>
        </div>

        <div className="overflow-y-auto" style={{ maxHeight: "calc(90vh - 160px)" }}>

          {/* STEP 1: Drop Zone */}
          {step === "drop" && (
            <div className="p-8 flex flex-col items-center gap-6">
              <div
                onDragOver={onDragOver}
                onDragLeave={onDragLeave}
                onDrop={onDrop}
                onClick={() => fileInputRef.current?.click()}
                className={`w-full rounded-xl border-2 border-dashed transition-all duration-200 cursor-pointer flex flex-col items-center justify-center gap-4 py-16 px-8 ${
                  isDragging ? "border-blue-500 bg-blue-50" : "border-gray-200 hover:border-blue-400 hover:bg-blue-50/40"
                }`}
              >
                <input
                  type="file"
                  accept=".xlsx,.xls,.csv"
                  className="hidden"
                  ref={fileInputRef}
                  onChange={(e) => { const f = e.target.files?.[0]; if (f) parseFile(f); }}
                />
                <div className={`h-16 w-16 rounded-2xl flex items-center justify-center transition-colors ${isDragging ? "bg-blue-500" : "bg-blue-100"}`}>
                  <Upload className={`h-8 w-8 transition-colors ${isDragging ? "text-white animate-bounce" : "text-blue-600"}`} />
                </div>
                <div className="text-center">
                  <p className="font-semibold text-gray-800 text-lg">{isDragging ? "Release to upload!" : "Drag & Drop your file here"}</p>
                  <p className="text-sm text-gray-500 mt-1">or <span className="text-blue-600 font-medium underline">click to browse</span></p>
                  <p className="text-xs text-gray-400 mt-3">Supports .xlsx, .xls, .csv</p>
                </div>
              </div>

              {/* Download Template */}
              <a
                href="/student_template.xlsx"
                download="student_template.xlsx"
                className="w-full flex items-center justify-center gap-2 rounded-full border border-blue-200 bg-blue-50 hover:bg-blue-100 text-blue-700 text-sm font-medium py-2.5 transition-colors"
                onClick={(e) => e.stopPropagation()}
              >
                <FileSpreadsheet className="h-4 w-4" />
                Download Excel Template
              </a>

              {/* Column Guide */}
              <div className="w-full rounded-xl border border-gray-100 bg-gray-50 p-4">
                <p className="text-xs font-semibold text-gray-600 mb-3 uppercase tracking-wide">Expected Column Names</p>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { col: "name", desc: "Full name of student", required: true },
                    { col: "email", desc: "Student email address", required: true },
                    { col: "class", desc: "e.g. Grade 10, Grade 11", required: false },
                    { col: "status", desc: "active / pending / inactive", required: false },
                  ].map((c) => (
                    <div key={c.col} className="flex items-start gap-2 bg-white rounded-lg p-2.5 border border-gray-100">
                      <code className="text-xs font-mono bg-blue-50 text-blue-700 px-1.5 py-0.5 rounded font-semibold">{c.col}</code>
                      <div>
                        <p className="text-xs text-gray-600 leading-tight">{c.desc}</p>
                        {c.required && <span className="text-[10px] text-red-500 font-medium">Required</span>}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* STEP 2: Preview */}
          {step === "preview" && (
            <div className="flex flex-col">
              {/* Stats bar */}
              <div className="grid grid-cols-3 gap-px bg-gray-100">
                <div className="bg-white px-5 py-3 text-center">
                  <p className="text-2xl font-bold text-gray-900">{previewData.length}</p>
                  <p className="text-xs text-gray-500 mt-0.5">Total Rows</p>
                </div>
                <div className="bg-white px-5 py-3 text-center">
                  <p className="text-2xl font-bold text-green-600">{validRows.length}</p>
                  <p className="text-xs text-gray-500 mt-0.5">Ready to Import</p>
                </div>
                <div className="bg-white px-5 py-3 text-center">
                  <p className="text-2xl font-bold text-red-500">{invalidRows.length}</p>
                  <p className="text-xs text-gray-500 mt-0.5">Skipped (Errors)</p>
                </div>
              </div>

              {/* Preview Table */}
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-gray-50 border-b border-gray-100">
                    <tr>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide w-8">#</th>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide">Name</th>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide">Email</th>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide">Class</th>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide">Status</th>
                      <th className="px-4 py-3 text-center text-xs font-semibold text-gray-500 uppercase tracking-wide">Valid</th>
                    </tr>
                  </thead>
                  <tbody>
                    {previewData.map((row, i) => (
                      <tr key={i} className={`border-b border-gray-50 ${row._valid ? "bg-white hover:bg-gray-50" : "bg-red-50/60 hover:bg-red-50"}`}>
                        <td className="px-4 py-2.5 text-gray-400 text-xs font-mono">{i + 1}</td>
                        <td className="px-4 py-2.5 font-medium text-gray-800">
                          {row.name || <span className="text-red-400 italic text-xs">Missing</span>}
                        </td>
                        <td className="px-4 py-2.5 text-gray-600">
                          {row.email || <span className="text-red-400 italic text-xs">Missing</span>}
                        </td>
                        <td className="px-4 py-2.5 text-gray-600">{row.enrolledClass}</td>
                        <td className="px-4 py-2.5">{getStatusBadge(row.status)}</td>
                        <td className="px-4 py-2.5 text-center">
                          {row._valid ? (
                            <CheckCircle2 className="h-4 w-4 text-green-500 mx-auto" />
                          ) : (
                            <div className="flex flex-col items-center gap-0.5">
                              <AlertCircle className="h-4 w-4 text-red-400 mx-auto" />
                              <span className="text-[10px] text-red-500 font-semibold leading-tight max-w-[120px]">
                                {row._error}
                              </span>
                            </div>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {invalidRows.length > 0 && (
                <div className="mx-4 my-3 px-3 py-2 bg-yellow-50 border border-yellow-200 rounded-lg flex items-start gap-2">
                  <AlertCircle className="h-4 w-4 text-yellow-600 mt-0.5 shrink-0" />
                  <p className="text-xs text-yellow-700">
                    {invalidRows.length} row(s) have errors and will be skipped.
                    Only the <span className="font-semibold text-green-700">{validRows.length} valid rows</span> will be added.
                  </p>
                </div>
              )}
            </div>
          )}

          {/* STEP 3: Uploading */}
          {step === "uploading" && (
            <div className="p-10 flex flex-col items-center gap-6">
              <div className="h-20 w-20 rounded-full bg-blue-50 flex items-center justify-center">
                <Users className="h-10 w-10 text-blue-600 animate-pulse" />
              </div>
              <div className="w-full max-w-sm text-center">
                <p className="font-semibold text-gray-800 mb-1">Importing {validRows.length} students…</p>
                <p className="text-sm text-gray-500 mb-4">Please wait, do not close this window.</p>
                <div className="w-full bg-gray-100 rounded-full h-3 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-blue-500 to-blue-600 transition-all duration-300"
                    style={{ width: `${progress}%` }}
                  />
                </div>
                <p className="text-xs text-gray-400 mt-2">{progress}% complete</p>
              </div>
            </div>
          )}

          {/* STEP 4: Done */}
          {step === "done" && (
            <div className="p-10 flex flex-col items-center gap-5">
              <div className="h-20 w-20 rounded-full bg-green-50 flex items-center justify-center">
                <CheckCircle2 className="h-10 w-10 text-green-500" />
              </div>
              <div className="text-center">
                <p className="font-bold text-gray-900 text-xl mb-1">Import Complete!</p>
                <p className="text-sm text-gray-500">Here's a summary:</p>
              </div>
              <div className="flex gap-4">
                <div className="text-center px-6 py-4 bg-green-50 rounded-xl border border-green-100">
                  <p className="text-3xl font-bold text-green-600">{uploadResults.success}</p>
                  <p className="text-xs text-green-700 mt-1 font-medium">Students Added</p>
                </div>
                {uploadResults.failed > 0 && (
                  <div className="text-center px-6 py-4 bg-red-50 rounded-xl border border-red-100">
                    <p className="text-3xl font-bold text-red-500">{uploadResults.failed}</p>
                    <p className="text-xs text-red-600 mt-1 font-medium">Failed</p>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="px-6 py-4 border-t border-gray-100 bg-gray-50 flex items-center justify-between gap-3">
          {step === "drop" && (
            <>
              <div />
              <Button variant="outline" onClick={onClose} className="text-gray-600 rounded-full">Cancel</Button>
            </>
          )}
          {step === "preview" && (
            <>
              <Button variant="outline" onClick={() => { setStep("drop"); setPreviewData([]); }} className="text-gray-600 rounded-full">
                ← Back
              </Button>
              <Button onClick={handleUpload} disabled={validRows.length === 0} className="bg-blue-600 hover:bg-blue-700 text-white min-w-[180px] rounded-full">
                <Upload className="h-4 w-4 mr-2 text-white" />
                Import {validRows.length} Student{validRows.length !== 1 ? "s" : ""}
              </Button>
            </>
          )}
          {step === "uploading" && (
            <>
              <div />
              <Button disabled className="min-w-[160px] opacity-60 cursor-not-allowed rounded-full">Uploading…</Button>
            </>
          )}
          {step === "done" && (
            <>
              <div />
              <Button onClick={() => { onSuccess(); onClose(); }} className="bg-green-600 hover:bg-green-700 text-white min-w-[160px] rounded-full">
                <CheckCircle2 className="h-4 w-4 mr-2 text-white" />
                Done
              </Button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────
export function AdminUserManagement() {
  const [records, setRecords] = useState<Student[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [gradeFilter, setGradeFilter] = useState("all");
  const [isFormOpen, setIsFormOpen] = useState(false);

  // Edit State
  const [editingId, setEditingId] = useState<string | null>(null);

  const [newStudent, setNewStudent] = useState({
    name: "",
    enrolledClass: "Grade 10-A",
    email: "",
    status: "active",
    password: "", // Add the password field
  });

  // Track the ID of the student we MIGHT delete
  const [deleteId, setDeleteId] = useState<string | null>(null);

  // 1. Triggered when you click the trash icon
  const confirmDelete = (id: string) => {
    setDeleteId(id); // This opens the dialog
  };

  // 2. Triggered when you click "Continue" in the dialog
  const executeDelete = async () => {
    if (deleteId) {
      try {
        await fetch(`${API_BASE_URL}/students/${deleteId}`, { method: "DELETE" });
        setRecords(records.filter((r) => r.id !== deleteId));
        setDeleteId(null);
      } catch (err) { console.error(err); }
    }
  };

  const startEdit = (record: Student) => {
    setEditingId(record.id!);
    setNewStudent({ name: record.name, email: record.email, enrolledClass: record.enrolledClass || record.enrolled_class || "Grade 10", status: record.status });
    setIsFormOpen(true);
  };

  const handleUpdateStudent = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await fetch(`${API_BASE_URL}/students/${editingId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newStudent),
      });
      fetchStudents();
      setIsFormOpen(false);
      setEditingId(null);
      setNewStudent({ name: "", email: "", enrolledClass: "Grade 10", status: "active" });
    } catch (err) { console.error(err); }
  };

  const handleAddStudent = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      // 1. Create Student Record
      const res = await fetch(`${API_BASE_URL}/students`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: newStudent.name,
          email: newStudent.email,
          enrolledClass: newStudent.enrolledClass,
          status: newStudent.status,
        }),
      });

      if (res.ok) {
        // 2. Automatically Create Login Account
        await fetch(`${API_BASE_URL}/users`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: newStudent.name,
            email: newStudent.email,
            password: newStudent.password || "student123", // Use inputted password or fallback
            role: "student",
          }),
        });

        // Refresh the list automatically
        window.location.reload();
      } else {
        alert("Failed to add student. Email might already exist.");
      }
    } catch (err) {
      console.log(err);
    }
  };

  const filteredRecords = records.filter((record) => {
    const studentClass = record.enrolledClass || record.enrolled_class || "";
    const matchesSearch =
      record.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      String(record.id || "").includes(searchTerm) ||
      record.email?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesGrade = gradeFilter === "all" || studentClass.toString().includes(gradeFilter);
    return matchesSearch && matchesGrade;
  });

  const stats = {
    total: records.length,
    active: records.filter((r) => r.status === "active").length,
    pending: records.filter((r) => r.status === "pending").length,
    inactive: records.filter((r) => r.status === "inactive").length,
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="p-8 max-w-[1600px] mx-auto">

        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl mb-2">User Management</h1>
          <p className="text-gray-600">Manage student records and accounts</p>
        </div>

        {/* Add / Edit Form */}
        {isFormOpen && (
          <Card className="mb-6 border-2 border-blue-100 bg-blue-50/30 animate-in fade-in slide-in-from-top-4">
            <CardHeader>
              <CardTitle className="text-lg">
                {editingId ? "Edit Student Information" : "Add New Student"}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={editingId ? handleUpdateStudent : handleAddStudent}>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
                  {/* 1. Name */}
                  <div className="space-y-2">
                    <Input
                      placeholder="Full Name"
                      required
                      value={newStudent.name}
                      onChange={(e) =>
                        setNewStudent({ ...newStudent, name: e.target.value })
                      }
                    />
                  </div>

                  {/* 2. Email */}
                  <div className="space-y-2">
                    <Input
                      type="email"
                      placeholder="Email Address"
                      required
                      value={newStudent.email}
                      onChange={(e) =>
                        setNewStudent({ ...newStudent, email: e.target.value })
                      }
                    />
                  </div>

                  {/* 3. Class Selection */}
                  <div className="space-y-2">
                    <Select
                      value={newStudent.enrolledClass}
                      onValueChange={(val) =>
                        setNewStudent({ ...newStudent, enrolledClass: val })
                      }
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select Class" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Grade 5">Grade 5</SelectItem>
                        <SelectItem value="Grade 6">Grade 6</SelectItem>
                        <SelectItem value="Grade 7">Grade 7</SelectItem>
                        <SelectItem value="Grade 8">Grade 8</SelectItem>
                        <SelectItem value="Grade 9">Grade 9</SelectItem>
                        <SelectItem value="Grade 10">Grade 10</SelectItem>
                        <SelectItem value="Grade 11">Grade 11</SelectItem>
                        <SelectItem value="Grade 12">Grade 12</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* 4. STATUS SELECTION (New Feature) */}
                  <div className="space-y-2">
                    <Select
                      value={newStudent.status}
                      onValueChange={(val) =>
                        setNewStudent({ ...newStudent, status: val })
                      }
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Account Status" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="active">
                          <span className="flex items-center text-green-600">
                            Active
                          </span>
                        </SelectItem>
                        <SelectItem value="pending">
                          <span className="flex items-center text-yellow-600">
                            Pending
                          </span>
                        </SelectItem>
                        <SelectItem value="inactive">
                          <span className="flex items-center text-gray-500">
                            Inactive
                          </span>
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* 5. PASSWORD (Only show when adding a new student) */}
                  {!editingId && (
                    <div className="space-y-2">
                      <Input
                        type="password"
                        placeholder="Set Login Password"
                        required
                        value={newStudent.password}
                        onChange={(e) =>
                          setNewStudent({
                            ...newStudent,
                            password: e.target.value,
                          })
                        }
                      />
                    </div>
                  )}
                </div>

                  {/* 5. PASSWORD (Only show when adding a new student) */}
                  {!editingId && (
                    <div className="space-y-2">
                      <Input
                        type="password"
                        placeholder="Set Login Password"
                        required
                        value={newStudent.password}
                        onChange={(e) =>
                          setNewStudent({
                            ...newStudent,
                            password: e.target.value,
                          })
                        }
                      />
                    </div>
                  )}
                </div>
                <div className="flex gap-2 justify-end">
                  <Button
                    type="button"
                    variant="ghost"
                    className="rounded-full"
                    onClick={() => {
                      setIsFormOpen(false);
                      setEditingId(null);
                      setNewStudent({
                        name: "",
                        email: "",
                        enrolledClass: "Grade 10-A",
                        status: "active",
                        password: "", // Make sure to clear this too!
                      });
                    }}
                  >
                    Cancel
                  </Button>
                  <Button type="submit" className="bg-green-600 hover:bg-green-700 min-w-[150px] rounded-full">
                    {editingId ? "Update Student" : "Save Student"}
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        )}

        {/* Main Card */}
        <Card className="border-0 shadow-lg bg-white">
          <CardHeader className="border-b border-gray-200">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <CardTitle className="text-xl">Student Records</CardTitle>
              <div className="flex flex-col sm:flex-row gap-3">
                {/* Search */}
                <div className="relative flex-1 min-w-[200px]">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input
                    type="text"
                    placeholder="Search students…"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 rounded-full"
                  />
                </div>

                {/* Grade Filter */}
                <Select value={gradeFilter} onValueChange={setGradeFilter}>
                  <SelectTrigger className="w-[150px] rounded-full">
                    <Filter className="h-4 w-4 mr-2" />
                    <SelectValue placeholder="Grade Filter" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Grades</SelectItem>
                    {["Grade 5","Grade 6","Grade 7","Grade 8","Grade 9","Grade 10","Grade 11","Grade 12"].map((g) => (
                      <SelectItem key={g} value={g}>{g}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                {/* Import from Excel Button */}
                <Button
                  onClick={() => setIsUploadModalOpen(true)}
                  variant="outline"
                  className="border-blue-300 text-blue-700 hover:bg-blue-50 hover:border-blue-400 min-w-[170px] rounded-full"
                >
                  <FileSpreadsheet className="h-4 w-4 mr-2 text-blue-700" />
                  Import from Excel
                </Button>

                {/* Add User Button */}
                <Button
                  onClick={() => { setIsFormOpen(!isFormOpen); setEditingId(null); }}
                  className="bg-blue-600 hover:bg-blue-700 text-white min-w-[130px] rounded-full"
                >
                  <UserPlus className="h-4 w-4 mr-2 text-white" />
                  {isFormOpen ? "Close Form" : "Add User"}
                </Button>
              </div>
            </div>
          </CardHeader>

          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="bg-gray-50 hover:bg-gray-50">
                    <TableHead className="w-[120px]">Student ID</TableHead>
                    <TableHead>Name</TableHead>
                    <TableHead>Email</TableHead>
                    <TableHead>Enrolled Class</TableHead>
                    <TableHead>Account Status</TableHead>
                    <TableHead className="w-[80px] text-center">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredRecords.map((record) => (
                    <TableRow key={record.id} className="hover:bg-gray-50">
                      <TableCell className="font-mono text-sm">{record.id}</TableCell>
                      <TableCell className="font-medium">{record.name}</TableCell>
                      <TableCell className="text-gray-600">
                        <div className="flex items-center gap-2">
                          <Mail className="h-4 w-4 text-gray-400" />
                          {record.email}
                        </div>
                      </TableCell>
                      <TableCell>{record.enrolled_class || record.enrolledClass}</TableCell>
                      <TableCell>{getStatusBadge(record.status)}</TableCell>
                      <TableCell className="text-center">
                        <DropdownMenu>
                          <DropdownMenuTrigger className="h-8 w-8 p-0 flex items-center justify-center rounded-md hover:bg-gray-100 transition-colors focus:outline-none">
                            <MoreVertical className="h-4 w-4 text-gray-500" />
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end" className="bg-white z-50 shadow-lg border border-gray-200 min-w-[150px]">
                            <DropdownMenuLabel className="px-2 py-1.5 text-xs font-semibold text-gray-500">Actions</DropdownMenuLabel>
                            <DropdownMenuItem onClick={() => startEdit(record)} className="cursor-pointer px-2 py-1.5 hover:bg-gray-50 flex items-center gap-2">
                              <Edit className="h-4 w-4 text-blue-600" />
                              <span>Edit</span>
                            </DropdownMenuItem>
                            <DropdownMenuItem className="cursor-pointer px-2 py-1.5 hover:bg-gray-50 flex items-center gap-2">
                              <Mail className="h-4 w-4 text-yellow-600" />
                              <span>Email</span>
                            </DropdownMenuItem>
                            <div className="h-px bg-gray-100 my-1" />
                            <DropdownMenuItem onClick={() => confirmDelete(record.id!)} className="text-red-600 cursor-pointer px-2 py-1.5 hover:bg-red-50 flex items-center gap-2">
                              <Trash2 className="h-4 w-4 text-red-600" />
                              <span>Delete</span>
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>

            {filteredRecords.length === 0 && (
              <div className="text-center py-12">
                <p className="text-gray-500">No students found matching your criteria</p>
              </div>
            )}

            <div className="border-t border-gray-200 px-6 py-4 flex items-center justify-between">
              <div className="text-sm text-gray-600">
                Showing {filteredRecords.length} of {records.length} students
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" disabled className="rounded-full">Previous</Button>
                <Button variant="outline" size="sm" className="rounded-full">Next</Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-6">
          {[
            { label: "Total Students", value: stats.total, color: "#2563eb" },
            { label: "Active", value: stats.active, color: "#16a34a" },
            { label: "Pending", value: stats.pending, color: "#ca8a04" },
            { label: "Inactive", value: stats.inactive, color: "#6b7280" },
          ].map((stat) => (
            <Card key={stat.label} className="border-0 shadow-sm bg-white hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <p className="text-sm font-medium text-gray-500 mb-2">{stat.label}</p>
                <div className="text-3xl font-bold" style={{ color: stat.color }}>{stat.value}</div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Excel Upload Modal */}
      {isUploadModalOpen && (
        <ExcelUploadModal
          onClose={() => setIsUploadModalOpen(false)}
          onSuccess={fetchStudents}
          apiBase={API_BASE_URL}
          existingRecords={records}
        />
      )}

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={!!deleteId} onOpenChange={() => setDeleteId(null)}>
        <AlertDialogContent className="bg-white rounded-xl">
          <AlertDialogHeader>
            <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete the student record from the database.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel onClick={() => setDeleteId(null)} className="rounded-full">Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={executeDelete} className="bg-red-600 hover:bg-red-700 text-white rounded-full">
              Delete Record
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}

