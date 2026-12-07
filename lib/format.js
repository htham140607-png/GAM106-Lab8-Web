const amount = new Intl.NumberFormat("vi-VN", { style: "currency", currency: "VND" });
const number = new Intl.NumberFormat("vi-VN");
const dateTime = new Intl.DateTimeFormat("vi-VN", {
  timeZone: "Asia/Ho_Chi_Minh",
  dateStyle: "short",
  timeStyle: "medium",
  hourCycle: "h23",
});

export const money = (value) => amount.format(value);
export const xu = (value) => `${number.format(value)} Xu`;
export const vietnamTime = (value) => dateTime.format(new Date(value));
