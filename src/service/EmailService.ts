// emailService.ts
import emailjs from "@emailjs/browser";

export const sendOrderEmail = async (order: any) => {
  return await emailjs.send(
    "service_yvq7rpi",
    "template_pj01enm",
    order,
    "tB1uTpWCBF9Qj2Sm6",
  );
};
