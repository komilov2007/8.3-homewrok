import Link from 'next/link';

export default function TeacherPage() {
  return (
    <div className="p-10 flex flex-col items-center ">
      <h1 className="mb-6 text-3xl font-bold">Teachers</h1>

      <div className="flex gap-10">
        <Link href="/teacher/main" className="rounded-lg border px-30 py-30 ">
          Main Teacher
        </Link>

        <Link href="/teacher/support" className="rounded-lg border px-30 py-30">
          Support Teacher
        </Link>
      </div>
    </div>
  );
}
