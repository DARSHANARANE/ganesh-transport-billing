
import Snackbar from "@mui/material/Snackbar";
import Alert from "@mui/material/Alert";

export type ToastSeverity = "success" | "error" | "warning" | "info";

interface ToastProps {
  open: boolean;
  message: string;
  severity?: ToastSeverity;
  onClose: () => void;
}

export default function Toast({
  open,
  message,
  severity = "success",
  onClose,
}: ToastProps) {
  return (
    <Snackbar
      open={open}
      autoHideDuration={3000}
      onClose={(_, reason) => {
        if (reason !== "clickaway") {
          onClose();
        }
      }}
      anchorOrigin={{
        vertical: "top",
        horizontal: "right",
      }}
    >
      <Alert
        onClose={onClose}
        severity={severity}
        variant="filled"
        sx={{ width: "100%" }}
      >
        {message}
      </Alert>
    </Snackbar>
  );
}
