import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  TextField,
} from "@mui/material";
import React, { useEffect, useState } from "react";
import type { Student } from "../../types/student.type";

interface Props {
  open: boolean;
  initial?: Partial<Student>;
  onClose: () => void;
  onSubmit: (data: {
    id?: string;
    name: string;
    age: number;
    grade: string;
  }) => void;
}

const StudentForm: React.FC<Props> = ({
  open,
  initial = {},
  onClose,
  onSubmit,
}) => {
  const [name, setName] = useState(initial.name ?? "");
  const [age, setAge] = useState(initial.age ?? 16);
  const [grade, setGrade] = useState(initial.grade ?? "");

  const [errorName, setErrorName] = useState(false);
  const [errorAge, setErrorAge] = useState(false);
  const [errorGrade, setErrorGrade] = useState(false);

  useEffect(() => {
    setName(initial.name ?? "");
    setAge(initial.age ?? 16);
    setGrade(initial.grade ?? "");
    setErrorName(false);
    setErrorAge(false);
    setErrorGrade(false);
  }, [initial, open]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    let valid = true;

    if (!name.trim()) {
      setErrorName(true);
      valid = false;
    }
    if (age <= 0) {
      setErrorAge(true);
      valid = false;
    }
    if (!grade.trim()) {
      setErrorGrade(true);
      valid = false;
    }

    if (!valid) return;

    onSubmit({
      id: initial.id,
      name: name.trim(),
      age: Number(age),
      grade: grade.trim(),
    });
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <form onSubmit={handleSubmit}>
        <DialogTitle>{initial.id ? "Edit Student" : "Add Student"}</DialogTitle>
        <DialogContent className="flex flex-col gap-4 !pt-2">
          <TextField
            label="Name"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              setErrorName(false);
            }}
            fullWidth
            autoFocus
            error={errorName}
            helperText={errorName ? "Name không được bỏ trống" : ""}
          />
          <TextField
            label="Age"
            type="number"
            value={age}
            onChange={(e) => {
              setAge(Number(e.target.value));
              setErrorAge(false);
            }}
            fullWidth
            error={errorAge}
            helperText={errorAge ? "Age không được bỏ trống" : ""}
          />
          <TextField
            label="Grade"
            value={grade}
            onChange={(e) => {
              setGrade(e.target.value);
              setErrorGrade(false);
            }}
            fullWidth
            error={errorGrade}
            helperText={errorGrade ? "Grade không được bỏ trống" : ""}
          />
        </DialogContent>

        <DialogActions>
          <Button onClick={onClose}>Cancel</Button>
          <Button type="submit" variant="contained" color="primary">
            {initial.id ? "Save" : "Add"}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
};

export default StudentForm;
