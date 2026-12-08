import { useEffect, useRef, useState } from "react";

const TimePickerModal = ({
  isOpen,
  onClose,
  initialTime,
  onTimeChange,
  title
}: {
  isOpen: boolean;
  onClose: () => void;
  initialTime: string;
  onTimeChange: (time: string) => void;
  title: string;
}) => {
  const [hours, setHours] = useState(0);
  const [minutes, setMinutes] = useState(0);
  const touchStartY = useRef(0);
  const touchEndY = useRef(0);

  useEffect(() => {
    if (initialTime) {
      const [h, m] = initialTime.split(':').map(Number);
      setHours(h);
      setMinutes(m);
    }
  }, [initialTime, isOpen]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartY.current = e.targetTouches[0].clientY;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndY.current = e.targetTouches[0].clientY;
  };

  const handleTouchEnd = (type: 'hours' | 'minutes') => {
    const deltaY = touchStartY.current - touchEndY.current;
    const threshold = 30;

    if (Math.abs(deltaY) > threshold) {
      if (type === 'hours') {
        if (deltaY > 0) {
          setHours(prev => prev === 23 ? 0 : prev + 1);
        } else {
          setHours(prev => prev === 0 ? 23 : prev - 1);
        }
      } else {
        if (deltaY > 0) {
          setMinutes(prev => prev === 59 ? 0 : prev + 1);
        } else {
          setMinutes(prev => prev === 0 ? 59 : prev - 1);
        }
      }
    }
  };

  const handleSave = () => {
    const timeString = `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}`;
    onTimeChange(timeString);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed z-50 inset-0 overflow-y-auto bg-black/60 flex items-center justify-center p-4">
      <div className="relative w-full max-w-sm rounded-2xl border border-[#c8a96b] bg-[#1f1f1f] p-6">
        <h2 className="text-lg font-semibold text-gold-1 mb-6 text-center">{title}</h2>

        <div className="flex justify-center items-center gap-8 mb-8">
          {/* Hours */}
          <div className="flex flex-col items-center">
            <button
              onClick={() => setHours(prev => prev === 23 ? 0 : prev + 1)}
              className="text-gold-2 hover:text-gold-1 text-2xl p-2"
            >
              ↑
            </button>
            <div
              className="bg-[#2a2a2a] rounded-lg p-4 min-w-[80px] text-center cursor-pointer select-none"
              onTouchStart={handleTouchStart}
              onTouchMove={handleTouchMove}
              onTouchEnd={() => handleTouchEnd('hours')}
            >
              <input
                type="number"
                min={0}
                max={23}
                value={hours}
                onChange={(e) => {
                  let val = parseInt(e.target.value) || 0;
                  if (val < 0) val = 0;
                  if (val > 23) val = 23;
                  setHours(val);
                }}
                className="w-full bg-transparent text-2xl font-mono text-gold-1 text-center outline-none
                            [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
              />
              <p className="text-xs text-gray-400 mt-1">Jam</p>
            </div>
            <button
              onClick={() => setHours(prev => prev === 0 ? 23 : prev - 1)}
              className="text-gold-2 hover:text-gold-1 text-2xl p-2"
            >
              ↓
            </button>
          </div>

          <div className="text-gold-1 text-3xl font-mono">:</div>

          {/* Minutes */}
          <div className="flex flex-col items-center">
            <button
              onClick={() => setMinutes(prev => prev === 59 ? 0 : prev + 1)}
              className="text-gold-2 hover:text-gold-1 text-2xl p-2"
            >
              ↑
            </button>
            <div
              className="bg-[#2a2a2a] rounded-lg p-4 min-w-[80px] text-center cursor-pointer select-none"
              onTouchStart={handleTouchStart}
              onTouchMove={handleTouchMove}
              onTouchEnd={() => handleTouchEnd('minutes')}
            >
              <input
                type="number"
                min={0}
                max={59}
                value={minutes}
                onChange={(e) => {
                  let val = parseInt(e.target.value) || 0;
                  if (val < 0) val = 0;
                  if (val > 59) val = 59;
                  setMinutes(val);
                }}
                className="w-full bg-transparent text-2xl font-mono text-gold-1 text-center outline-none
                            [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
              />
              <p className="text-xs text-gray-400 mt-1">Menit</p>
            </div>
            <button
              onClick={() => setMinutes(prev => prev === 0 ? 59 : prev - 1)}
              className="text-gold-2 hover:text-gold-1 text-2xl p-2"
            >
              ↓
            </button>
          </div>


        </div>

        <div className="flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm rounded-md border border-gray-300 bg-white text-gray-700 hover:bg-gray-100"
          >
            Batal
          </button>
          <button
            onClick={handleSave}
            className="px-4 py-2 text-sm rounded-md bg-gold-2 hover:bg-gold-1 text-black-1"
          >
            Simpan
          </button>
        </div>
      </div>
    </div>
  );
};

export default TimePickerModal;