import { useState } from "react";
import { MAX_MESSAGE_LENGTH } from "../constants";

interface Props {
  disabled: boolean;
  onSend: (content: string) => void;
}

export default function MessageInput({ disabled, onSend }: Props) {
  const [value, setValue] = useState("");

  const submit = () => {
    const text = value.trim();
    if (!text || disabled) return;
    onSend(text);
    setValue("");
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    // isComposing: đang gõ dở bằng bộ gõ tiếng Việt (Telex/VNI), Enter lúc này là chốt chữ, không phải gửi
    if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
      e.preventDefault();
      submit();
    }
  };

  return (
    <form
      className="chat-input"
      onSubmit={(e) => {
        e.preventDefault();
        submit();
      }}
    >
      <textarea
        className="chat-input__field"
        rows={1}
        placeholder={disabled ? "Đang chờ kết nối..." : "Nhập tin nhắn..."}
        maxLength={MAX_MESSAGE_LENGTH}
        value={value}
        disabled={disabled}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={handleKeyDown}
        aria-label="Nhập tin nhắn"
      />
      <button
        type="submit"
        className="chat-input__send"
        disabled={disabled || !value.trim()}
        aria-label="Gửi"
      >
        <i className="bi bi-send-fill" />
      </button>
    </form>
  );
}
