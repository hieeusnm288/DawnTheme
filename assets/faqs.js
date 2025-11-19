document.addEventListener("DOMContentLoaded", function () {
  const listQuestion = document.querySelector(".faq__list");

  const faqItems = document.querySelectorAll(".faq__content");
  // Mở phần tử đầu tiên khi vào trang web
  if (faqItems.length > 0) {
    const firstItem = faqItems[0];
    const firstAnswer = firstItem.querySelector(".faq__content__answer");
    const firstOpen = firstItem.querySelector(".open_ques");
    const firstClose = firstItem.querySelector(".close_ques");

    firstAnswer.classList.add("open");
    firstOpen.classList.add("d-none");
    firstClose.classList.remove("d-none");
  }

  // Gán sự kiện click cho các mục
  faqItems.forEach((item) => {
    const question = item.querySelector(".faq__content__question");
    const answer = item.querySelector(".faq__content__answer");
    const open = item.querySelector(".open_ques");
    const close = item.querySelector(".close_ques");

    question.addEventListener("click", () => {
      const isOpen = answer.classList.contains("open");

      // Đóng tất cả các mục khác
      document.querySelectorAll(".faq__content__answer").forEach((a) => {
        a.classList.remove("open");
      });
      document.querySelectorAll(".open_ques").forEach((a) => {
        a.classList.remove("d-none");
      });
      document.querySelectorAll(".close_ques").forEach((a) => {
        a.classList.add("d-none");
      });

      if (!isOpen) {
        answer.classList.add("open");
        open.classList.add("d-none");
        close.classList.remove("d-none");
      }
    });
  });
});
