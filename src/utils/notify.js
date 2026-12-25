import { Modal } from "antd";

// Non-blocking replacement for window.alert(); always takes a single string.
export function notifyError(content, title = "Error") {
  Modal.error({ title, content });
}

export function notifyInfo(content, title = "Info") {
  Modal.info({ title, content });
}
