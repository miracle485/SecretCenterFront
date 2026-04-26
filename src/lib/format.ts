import dayjs from "dayjs";

export function formatDateTime(value?: string | null) {
  if (!value) {
    return "未提供";
  }

  return dayjs(value).format("YYYY-MM-DD HH:mm:ss");
}

export function formatNullable(value?: string | null) {
  if (!value) {
    return "未填写";
  }

  return value;
}
