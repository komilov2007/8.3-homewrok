import Link from 'next/link';

const teachers = [
  { id: 1, name: 'Nodira', subject: 'Biology' },
  { id: 2, name: 'Bekzod', subject: 'Chemistry' },
  { id: 3, name: 'Kamola', subject: 'History' },
];

export default function SupportTeachersPage() {
  return (
    <div className="p-10 flex flex-col items-center">
      <h1 className="mb-6 text-3xl font-bold">Main Teachers</h1>

      <div className="flex gap-4">
        {teachers.map((teacher) => (
          <Link
            key={teacher.id}
            href={`/teacher/main/${teacher.id}`}
            className="rounded-lg border p-4 w-120 h-50 flex flex-col items-center justify-center"
          >
            <h2 className="text-xl font-semibold">{teacher.name}</h2>
            <p>{teacher.subject}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
