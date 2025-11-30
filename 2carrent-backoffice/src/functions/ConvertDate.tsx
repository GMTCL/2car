import { DateArg, format, getDate, lastDayOfMonth, setDate } from "date-fns";
import { th } from "date-fns/locale";

interface CalendarTitle {
  dateString: String;
  date: number;
}

export const convertDateToDateArray = (date: DateArg<Date> & {}) => {
  let temp: CalendarTitle[] = [];
  let maxDay: number = lastDayOfMonth(date).getDate();
  for (let index = 1; index <= maxDay; index++) {
    const nowdate = setDate(date, index);
    temp.push({
      date: index,
      dateString: format(nowdate, "iiiiii", { locale: th }),
    });
  }
  return temp
};


export const convertDateToMonthYear = (date: DateArg<Date> & {}) => {
  return format(date, "MMM yyyy", { locale: th })
};
