import Link from "next/link";
import { Plus, FileText, CalendarPlus } from "lucide-react";
import { getClasses } from "@/lib/dal";
import { createClient } from "@/lib/supabase/server";
import { Button } from "@/components/ui/Button";
import { UpcomingOverview } from "@/components/dashboard/UpcomingOverview";

export default async function ClassesPage() {
  const classes = await getClasses();

  const draftSyllabi = classes.filter((c) => c.status === "draft");
  const activeClasses = classes.filter((c) => c.status !== "draft");

  return (
    <div className="flex flex-col gap-8">
      <div className="flex items-center justify-between">
        <h1 className="font-serif text-2xl font-medium text-stone-900">Your classes</h1>
        <Link href="/classes/upload">
          <Button>
            <Plus className="h-4 w-4" />
            Upload syllabus
          </Button>
        </Link>
      </div>

      {activeClasses.length > 0 && (
        <Link
          href="/account#calendar-sync"
          className="-mt-4 flex items-center gap-1.5 self-start text-sm text-stone-500 hover:text-clay-600"
        >
          <CalendarPlus className="h-3.5 w-3.5" />
          Sync your schedule to Google, Apple, or Outlook Calendar
        </Link>
      )}

      {classes.length === 0 && (
        <div className="flex flex-col items-center gap-6 rounded-2xl border border-dashed border-stone-300 bg-white/50 px-6 py-14 text-center">
          <FileText className="h-8 w-8 text-stone-400" />
          <div>
            <h2 className="font-serif text-xl font-medium text-stone-900">Welcome! Let&apos;s build your semester.</h2>
            <p className="mt-1 text-stone-600">Start with one syllabus. It takes about two minutes.</p>
          </div>
          <ol className="grid w-full max-w-2xl gap-3 text-left text-sm text-stone-600 sm:grid-cols-3">
            <li className="rounded-xl border border-stone-200 bg-white p-4"><span className="font-medium text-stone-900">1. Upload</span><br />A syllabus PDF for one class.</li>
            <li className="rounded-xl border border-stone-200 bg-white p-4"><span className="font-medium text-stone-900">2. Review</span><br />Check the dates Claude found.</li>
            <li className="rounded-xl border border-stone-200 bg-white p-4"><span className="font-medium text-stone-900">3. Sync</span><br />Add it to Google, Apple, or Outlook.</li>
          </ol>
          <Link href="/classes/upload">
            <Button>Upload your first syllabus</Button>
          </Link>
        </div>
      )}

      {activeClasses.length > 0 && <UpcomingOverview />}

      {draftSyllabi.length > 0 && (
        <DraftList classIds={draftSyllabi.map((c) => c.id)} names={draftSyllabi.map((c) => c.name)} />
      )}

      {activeClasses.length > 0 && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {activeClasses.map((klass) => (
            <Link
              key={klass.id}
              href={`/classes/${klass.id}/calendar`}
              className="rounded-2xl border border-stone-200 bg-white p-5 transition-all hover:-translate-y-0.5 hover:shadow-md hover:shadow-stone-900/5"
            >
              <div className="mb-3 h-1.5 w-10 rounded-full" style={{ backgroundColor: klass.color }} />
              <h2 className="font-serif text-lg font-medium text-stone-900">{klass.name}</h2>
              {klass.course_code && (
                <p className="text-sm text-stone-500">{klass.course_code}</p>
              )}
              {klass.term && <p className="text-sm text-stone-500">{klass.term}</p>}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

async function DraftList({ classIds, names }: { classIds: string[]; names: string[] }) {
  const supabase = await createClient();
  const { data: syllabi } = await supabase
    .from("syllabi")
    .select("id, class_id, parse_status")
    .in("class_id", classIds);

  return (
    <div className="flex flex-col gap-2">
      <h2 className="text-sm font-medium text-stone-500">Awaiting review</h2>
      {classIds.map((classId, i) => {
        const syllabus = syllabi?.find((s) => s.class_id === classId);
        if (!syllabus) return null;
        const isParsed = syllabus.parse_status === "parsed";
        return (
          <Link
            key={classId}
            href={
              isParsed
                ? `/classes/${classId}/review/${syllabus.id}`
                : `/classes/upload?retry=${syllabus.id}`
            }
            className="flex items-center justify-between rounded-xl border border-clay-200 bg-clay-50 px-4 py-3 text-sm"
          >
            <span className="text-stone-800">{names[i]}</span>
            <span className="font-medium text-clay-700">
              {isParsed
                ? "Review extracted schedule ->"
                : syllabus.parse_status === "failed"
                  ? "Parsing failed — retry"
                  : "Processing..."}
            </span>
          </Link>
        );
      })}
    </div>
  );
}
