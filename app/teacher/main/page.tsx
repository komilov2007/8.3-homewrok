import Link from 'next/link';

const teachers = [
  { id: 1, name: 'Temur', oqishi: 'Stamotolog' },
  { id: 2, name: 'Sardor', oqishi: 'Diplomat' },
  { id: 3, name: 'Aziz', oqishi: 'Moliya' },
];

export default function MainTeachersPage() {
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
            <p>{teacher.oqishi}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
