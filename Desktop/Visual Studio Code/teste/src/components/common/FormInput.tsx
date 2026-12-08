import TextField from '@mui/material/TextField';
import type { TextFieldProps } from '@mui/material/TextField';

type FormInputProps = Omit<
  TextFieldProps,
  'name' | 'error' | 'helperText'
> & {
  name: string;
  errorMessage?: string;
};

export default function FormInput({
  name,
  errorMessage,
  ...props
}: FormInputProps) {
  return (
    <TextField
      fullWidth
      required
      variant="outlined"
      id={name}
      name={name}
      {...props}
      error={Boolean(errorMessage)}
      helperText={errorMessage}
    />
  );
}