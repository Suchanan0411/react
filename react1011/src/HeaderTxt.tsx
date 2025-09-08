type HeaderTxtProps = {
  title: string;
  txtsize: string;   // ขนาดตัวหนังสือ
  status: boolean;   // true = เขียว, false = แดง
};

export default function HeaderTxt({ title, txtsize, status }: HeaderTxtProps) {
  return (
    <h1
      style={{ fontSize: `${txtsize}px` }}
      className={status ? "green-txt" : "red-txt"}
    >
      {title}
    </h1>
  );
}
