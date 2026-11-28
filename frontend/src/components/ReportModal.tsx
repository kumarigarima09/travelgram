import React, { useState } from 'react';
import { X, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { Post } from '../types';

interface ReportModalProps {
  isOpen: boolean;
  onClose: () => void;
  post: Post | null;
}

export const ReportModal: React.FC<ReportModalProps> = ({ isOpen, onClose, post }) => {
  const [reason, setReason] = useState<string>('inaccurate_info');
  const [details, setDetails] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen || !post) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setDetails('');
      onClose();
    }, 1800);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div className="w-full max-w-md bg-[#181818] dark:bg-[#181818] light:bg-white border border-[#2e2e2e] dark:border-[#2e2e2e] light:border-gray-200 rounded-3xl shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-[#262626] dark:border-[#262626] light:border-gray-200">
          <div className="flex items-center gap-2 text-rose-500">
            <AlertTriangle className="w-5 h-5" />
            <h3 className="font-bold text-base text-white dark:text-white light:text-black">
              Report Community Content
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-full text-gray-400 hover:text-white dark:hover:text-white light:hover:text-black"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {submitted ? (
          <div className="p-8 text-center space-y-2">
            <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto" />
            <h4 className="text-base font-bold text-white dark:text-white light:text-black">
              Report Received
            </h4>
            <p className="text-xs text-gray-400">
              Thank you. Community moderators will review this thread within 24 hours to maintain safe and accurate travel recommendations.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-5 space-y-4">
            <p className="text-xs text-gray-400">
              Reporting thread by <strong className="text-gray-200">{post.author.name}</strong> regarding <strong className="text-gray-200">{post.placeName}</strong>:
            </p>

            <div className="space-y-2">
              <label className="block text-xs font-semibold text-gray-300">
                Reason for report:
              </label>

              {[
                { id: 'inaccurate_info', label: 'Inaccurate or outdated travel information' },
                { id: 'safety_risk', label: 'Safety, hazardous route or emergency spoof' },
                { id: 'inappropriate_media', label: 'Inappropriate media or offensive language' },
                { id: 'commercial_spam', label: 'Commercial spam or unsolicited promotion' }
              ].map(item => (
                <label
                  key={item.id}
                  className={`flex items-center gap-2.5 p-2.5 rounded-xl border cursor-pointer text-xs transition-colors ${
                    reason === item.id
                      ? 'bg-[#222222] border-[#0095F6] text-white'
                      : 'bg-[#202020] border-[#2c2c2c] text-gray-300 hover:bg-[#252525]'
                  }`}
                >
                  <input
                    type="radio"
                    name="report_reason"
                    checked={reason === item.id}
                    onChange={() => setReason(item.id)}
                    className="accent-[#0095F6]"
                  />
                  <span>{item.label}</span>
                </label>
              ))}
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-300 mb-1">
                Additional context (optional):
              </label>
              <textarea
                rows={3}
                value={details}
                onChange={e => setDetails(e.target.value)}
                placeholder="Help us understand the issue..."
                className="w-full bg-[#202020] border border-[#2c2c2c] rounded-xl p-2.5 text-xs text-white placeholder-gray-500 outline-none focus:border-[#0095F6]"
              />
            </div>

            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-full text-xs font-semibold text-gray-400 hover:text-white"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-full bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold shadow-md transition-colors"
              >
                Submit Report
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
