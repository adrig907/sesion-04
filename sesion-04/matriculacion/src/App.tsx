import { useState, type FormEvent } from 'react';
import './App.css';
import EnrolmentForm from './components/EnrolmentForm/EnrolmentForm';
import EnrolList from './components/EnrolList/EnrolList';
import type { Student } from './entities/Student';

function App() {
  const [program, setProgram] = useState('UG');
  const [ugEnrolments, setUGEnrolments] = useState(0);
  const [pgEnrolments, setPGEnrolments] = useState(0);
  const [student, setStudent] = useState<Student>();
  const [editingStudent, setEditingStudent] = useState<Student>();

  const handleChangeEnrolments = (updateEnrolments: number) => {
    if (program === 'UG') {
      setUGEnrolments(updateEnrolments);
    } else {
      setPGEnrolments(updateEnrolments);
    }
  };

  const handleStudentRemoved = (removed: Student): void => {
    if (removed.program === 'UG') {
      setUGEnrolments((n) => n - 1);
    } else {
      setPGEnrolments((n) => n - 1);
    }
  };

  const handleChangeProgram = (event: FormEvent<HTMLLIElement>) => {
    setProgram((event.target as HTMLInputElement).value);
  };

  const selectedEnrolments = (): number => {
    return program === 'UG' ? ugEnrolments : pgEnrolments;
  };

  return (
    <div className="App">
      <div className="programs">
        <ul className="ulEnrol">
          <li className="parentLabels" onChange={handleChangeProgram}>
            <input type="radio" value="UG" name="programGroup" defaultChecked />
            Grado
            <input type="radio" className="radioSel" value="PG" name="programGroup" />
            Postgrado
          </li>
          <li>Matriculaciones actuales: {selectedEnrolments()}</li>
        </ul>
      </div>
      <EnrolmentForm
        chosenProgram={program}
        currentEnrolments={selectedEnrolments()}
        onChangeEnrolments={handleChangeEnrolments}
        onStudentChanged={setStudent}
        editingStudent={editingStudent}
      />
      <EnrolList
        student={student}
        onStudentRemoved={handleStudentRemoved}
        // Copia nueva en cada clic: así el efecto del formulario se vuelve a
        // ejecutar aunque se edite dos veces el mismo estudiante (p. ej. tras Cancelar)
        onStudentEditing={(s) => setEditingStudent({ ...s })}
      />
    </div>
  );
}

export default App;
