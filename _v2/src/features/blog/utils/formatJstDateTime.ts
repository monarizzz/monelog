import dayjs from "dayjs";
import timezone from "dayjs/plugin/timezone";
import utc from "dayjs/plugin/utc";

dayjs.extend(utc);
dayjs.extend(timezone);

// タイムゾーンを指定しないと実行環境の時刻になり、UTC で動く Vercel では 9 時間前になる
const formatJstDateTime = (date: string) =>
  dayjs(date).tz("Asia/Tokyo").format("YYYY/MM/DD HH:mm");

export default formatJstDateTime;
