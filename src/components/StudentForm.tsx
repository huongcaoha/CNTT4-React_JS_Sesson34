import {
  Button,
  MenuItem,
  Select,
  TextField,
  type SelectChangeEvent,
} from '@mui/material';

import React from 'react';
import type { ErrorForm, Student } from '../utils/types';

interface StudentFormProps {
  onSubmit: (student: Student) => boolean;
  errorForm: ErrorForm;
  form: Student;
  setForm: React.Dispatch<React.SetStateAction<Student>>;
  idUpdate: string;
  handleCancelUpdate: () => void;
}

type InputChangeEvent = React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>;
type FormChangeEvent = InputChangeEvent | SelectChangeEvent;

const StudentForm: React.FC<StudentFormProps> = ({ onSubmit, errorForm, form, setForm, idUpdate, handleCancelUpdate }) => {


  const handleChange = (e: FormChangeEvent) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };




  const handleSubmit = () => {

    const rs = onSubmit(form);
    if (rs) {
      setForm({
        id: '',
        name: '',
        age: 0,
        gender: 'Nam',
        birthday: '',
        hometown: '',
        address: '',
      });
    }
  };


  return (
    <div className="w-1/3 p-4 border rounded-xl shadow">
      <h2 className="font-semibold mb-4">Thông Tin Sinh Viên</h2>
      <div className="flex flex-col gap-4">
        <TextField
          label="Mã sinh viên"
          name="id"
          value={form.id}
          onChange={handleChange}
          fullWidth
          error={!!errorForm.id}
          helperText={errorForm.id}
        />
        <TextField
          label="Tên sinh viên"
          name="name"
          value={form.name}
          onChange={handleChange}
          fullWidth
          error={!!errorForm.name}
          helperText={errorForm.name}
        />
        <TextField
          label="Tuổi"
          name="age"
          type="number"
          value={form.age}
          onChange={handleChange}
          fullWidth
          error={!!errorForm.age}
          helperText={errorForm.age}
        />
        <Select name="gender" value={form.gender} onChange={handleChange} fullWidth>
          <MenuItem value="Nam">Nam</MenuItem>
          <MenuItem value="Nữ">Nữ</MenuItem>
        </Select>
        <TextField
          type="date"
          label="Ngày sinh"
          name="birthday"
          value={form.birthday}
          onChange={handleChange}
          fullWidth
          InputLabelProps={{ shrink: true }}
          error={!!errorForm.birthday}
          helperText={errorForm.birthday}
        />
        <TextField
          label="Nơi sinh"
          name="hometown"
          value={form.hometown}
          onChange={handleChange}
          fullWidth
          error={!!errorForm.hometown}
          helperText={errorForm.hometown}
        />
        <TextField
          label="Địa chỉ"
          name="address"
          value={form.address}
          onChange={handleChange}
          fullWidth
          error={!!errorForm.address}
          helperText={errorForm.address}
        />
        <Button variant="contained" color="primary" onClick={handleSubmit}>
          Submit
        </Button>
        {idUpdate && <Button variant="contained" color="error" onClick={handleCancelUpdate}>
          Cancel
        </Button>}

      </div>
    </div>
  );
};

export default StudentForm;
