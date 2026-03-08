'use client';

import { useRouter } from 'next/navigation';
import { useDispatch } from 'react-redux';
import { addDebtStudent } from '@/store';
import { students } from '@/data/students';

export default function StudentsPage() {
  const router = useRouter();
  const dispatch = useDispatch();

  function handleClick(student: any) {
    if (student.debt > 0) {
      dispatch(addDebtStudent(student));
    }

    router.push(`/students/${student.slug.join('/')}`);
  }

  return (
    <div className="p-10 flex flex-col items-center">
      <h1 className="text-3xl font-bold mb-6">Students</h1>

      <div className=" gap-4 flex ">
        {students.map((student) => (
          <div
            key={student.id}
            onClick={() => handleClick(student)}
            className="border p-5 rounded-lg cursor-pointer w-120 h-50 text-center justify-center hover:bg-gray-100"
          >
            <h2 className="text-xl font-semibold">{student.name}</h2>
            <p>Group: {student.group}</p>

            <p className={student.debt > 0 ? 'text-red-600' : 'text-green-600'}>
              {student.debt > 0 ? `Debt: ${student.debt} so'm` : 'Qarzi yo‘q'}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
