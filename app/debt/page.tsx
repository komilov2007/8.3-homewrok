'use client';

import { useDispatch, useSelector } from 'react-redux';
import { RootState, removeDebtStudent, clearDebtStudents } from '@/store';

export default function DebtPage() {
  const dispatch = useDispatch();

  const debtStudents = useSelector(
    (state: RootState) => state.debt.debtStudents
  );

  return (
    <div className="p-10">
      <h1 className="mb-6 text-3xl font-bold">Debt Students</h1>

      {debtStudents.length === 0 ? (
        <p>Qarzdor studentlar yo‘q</p>
      ) : (
        <>
          <button
            onClick={() => dispatch(clearDebtStudents())}
            className="mb-5 rounded bg-red-500 px-4 py-2 text-white"
          >
            Clear All
          </button>

          <div className="grid gap-4">
            {debtStudents.map((student: any) => (
              <div
                key={student.id}
                className="flex items-center justify-between rounded-lg border p-5"
              >
                <div>
                  <h2 className="text-xl font-semibold">{student.name}</h2>
                  <p>Group: {student.group}</p>
                  <p className="text-red-600">Debt: {student.debt} so'm</p>
                </div>

                <button
                  onClick={() => dispatch(removeDebtStudent(student.id))}
                  className="rounded bg-black px-4 py-2 text-white"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
