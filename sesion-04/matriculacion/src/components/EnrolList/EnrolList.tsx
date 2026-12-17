import { useEffect, useState } from 'react';
import {
  DataGrid,
  DataGridHeader,
  DataGridHeaderCell,
  DataGridBody,
  DataGridRow,
  DataGridCell,
  createTableColumn,
  type TableColumnDefinition,
} from '@fluentui/react-components';
import type { Student } from '../../entities/Student';
import './EnrolList.css';

const columns: TableColumnDefinition<Student>[] = [
  createTableColumn<Student>({
    columnId: 'firstName',
    renderHeaderCell: () => 'Nombre',
    renderCell: (item) => item.firstName,
  }),
  createTableColumn<Student>({
    columnId: 'lastName',
    renderHeaderCell: () => 'Apellidos',
    renderCell: (item) => item.lastName,
  }),
  createTableColumn<Student>({
    columnId: 'program',
    renderHeaderCell: () => 'Estudios',
    renderCell: (item) => item.program,
  }),
];

interface EnrolListProps {
  student?: Student;
}

function EnrolList(props: EnrolListProps) {
  const [items, setItems] = useState<Student[]>([]);

  // Depende de props.student y no de props: si no, cualquier cambio del
  // padre (p. ej. el radio de estudios) añadiría una fila nueva.
  useEffect(() => {
    if (props.student && props.student.id === undefined) {
      const student: Student = { ...props.student, id: crypto.randomUUID() };
      setItems((prev) => [...prev, student]);
    }
  }, [props.student]);

  return (
    <div className="enrolList">
      <DataGrid items={items} columns={columns} getRowId={(item) => item.id ?? ''}>
        <DataGridHeader>
          <DataGridRow>
            {({ renderHeaderCell }) => (
              <DataGridHeaderCell>{renderHeaderCell()}</DataGridHeaderCell>
            )}
          </DataGridRow>
        </DataGridHeader>
        <DataGridBody<Student>>
          {({ item, rowId }) => (
            <DataGridRow<Student> key={rowId}>
              {({ renderCell }) => <DataGridCell>{renderCell(item)}</DataGridCell>}
            </DataGridRow>
          )}
        </DataGridBody>
      </DataGrid>
    </div>
  );
}

export default EnrolList;
