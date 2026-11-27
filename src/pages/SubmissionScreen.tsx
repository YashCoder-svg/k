import { useState } from 'react';
import { Star, X } from 'lucide-react';
import handImage from '../assets/hands-success.png';

export default function SubmissionScreen() {
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [feedback, setFeedback] = useState('');
  const [tabCloseBlocked, setTabCloseBlocked] = useState(false);

  const handleClose = () => {
    window.open('', '_self');
    window.close();
    // Fallback if browser security prevents script from closing a user-opened tab
    setTimeout(() => {
      if (!window.closed) {
        setTabCloseBlocked(true);
      }
    }, 150);
  };

  if (tabCloseBlocked) {
    return (
      <div className="min-h-screen bg-[#0D2B59] flex items-center justify-center p-4 font-sans text-center">
        <div className="bg-[#E3E7EC] rounded-[4px] px-8 py-7 max-w-[420px] shadow-xl">
          <h2 className="text-[#182B40] text-[16px] font-bold mb-2">
            Assessment Session Ended
          </h2>
          <p className="text-[#4A5B6C] text-[13.5px] leading-relaxed">
            Your browser prevented automatic tab closing. You can safely close this tab now (Ctrl + W).
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0D2B59] flex items-center justify-center px-4 py-8 font-sans relative select-none">
      {/* Top-right red close button matching the screenshot */}
      <button
        type="button"
        onClick={handleClose}
        title="Close"
        className="fixed top-4 right-4 w-[34px] h-[34px] bg-[#E04338] hover:bg-[#C9362C] text-white rounded-[4px] flex items-center justify-center shadow-sm transition-colors cursor-pointer"
      >
        <X size={16} strokeWidth={2.5} />
      </button>

      {/* Centered Submission Container */}
      <div className="w-full max-w-[660px] flex flex-col gap-[2px] shadow-xl">
        {/* Main Top Card */}
        <div className="bg-[#E3E7EC] rounded-t-[4px] flex flex-col items-center text-center overflow-hidden">
          {/* Illustration Banner with subtle navy side framing */}
          <div className="w-full bg-[#081E4A] px-3.5 flex justify-center">
            <div className="w-full bg-white flex justify-center overflow-hidden">
              <img
                src={handImage}
                alt="Test completed successfully"
                className="w-full h-[178px] object-cover object-center"
              />
            </div>
          </div>

          {/* Invigilator Instructions */}
          <div className="px-8 pt-6 pb-8 flex flex-col items-center">
            <h2 className="text-[#182B40] text-[16.5px] font-bold mb-3.5 leading-[1.4] max-w-[500px]">
              You are requested to show your exam submission screen to the invigilator before leaving the exam hall.
            </h2>

            <p className="text-[#4A5B6C] text-[14px] font-normal mb-4 leading-[1.55] max-w-[540px]">
              This is to ensure that your exam has been successfully submitted and recorded in the system. Please wait for the invigilator&apos;s confirmation before exiting.
            </p>

            <h3 className="text-[#182B40] text-[14.5px] font-bold mb-10 leading-[1.45] max-w-[510px]">
              Do not leave the exam hall without showing your submission screen and receiving confirmation from the invigilator.
            </h3>

            <p className="text-[#7E8D9B] text-[12.5px] tracking-[0.01em]">
              Your responses have been submitted
            </p>
          </div>
        </div>

        {/* Bottom Feedback Card */}
        <div className="bg-[#E3E7EC] rounded-b-[4px] px-10 py-7 flex flex-col items-center text-center">
          <p className="text-[#596A7B] text-[13.5px] mb-3.5">
            How was your test taking experience?
          </p>

          <div className="flex items-center gap-[8px] mb-5">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                onMouseEnter={() => setHoverRating(star)}
                onMouseLeave={() => setHoverRating(0)}
                onClick={() => setRating(star)}
                className="focus:outline-none transition-transform hover:scale-110 active:scale-95 cursor-pointer"
                aria-label={`Rate ${star} star${star > 1 ? 's' : ''}`}
              >
                <Star
                  className={`w-[24px] h-[24px] ${
                    (hoverRating || rating) >= star
                      ? 'fill-[#182B40] text-[#182B40]'
                      : 'text-[#6A7B8C] fill-transparent'
                  } stroke-[1.5] transition-colors duration-150`}
                />
              </button>
            ))}
          </div>

          <p className="text-[#596A7B] text-[13px] mb-3">
            Anything else you would like to tell us?
          </p>

          <textarea
            value={feedback}
            onChange={(e) => setFeedback(e.target.value)}
            className="w-full max-w-[460px] h-[84px] bg-transparent border border-[#AEB9C4] rounded-[3px] px-3 py-2.5 text-[13px] text-[#182B40] placeholder:text-[#96A3B0] resize-none focus:outline-none focus:border-[#6A7B8C] transition-colors select-text"
            placeholder="Please write your feedback here..."
          />
        </div>
      </div>
    </div>
  );
}
