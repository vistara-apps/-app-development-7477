import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Pen, Eraser, Square, Circle, Type, Save } from 'lucide-react';

interface WhiteboardAreaProps {
  variant?: 'empty' | 'withElements';
  onSave?: (data: any) => void;
}

export const WhiteboardArea: React.FC<WhiteboardAreaProps> = ({
  variant = 'empty',
  onSave
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [tool, setTool] = useState<'pen' | 'eraser' | 'square' | 'circle' | 'text'>('pen');
  const [strokeColor, setStrokeColor] = useState('#667eea');

  const tools = [
    { id: 'pen', icon: Pen, label: 'Pen' },
    { id: 'eraser', icon: Eraser, label: 'Eraser' },
    { id: 'square', icon: Square, label: 'Rectangle' },
    { id: 'circle', icon: Circle, label: 'Circle' },
    { id: 'text', icon: Type, label: 'Text' }
  ];

  const colors = ['#667eea', '#764ba2', '#f093fb', '#f5576c', '#4facfe', '#43e97b'];

  const startDrawing = (e: React.MouseEvent) => {
    setIsDrawing(true);
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    ctx.beginPath();
    ctx.moveTo(x, y);
  };

  const draw = (e: React.MouseEvent) => {
    if (!isDrawing) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    ctx.lineWidth = tool === 'eraser' ? 10 : 2;
    ctx.lineCap = 'round';
    ctx.strokeStyle = tool === 'eraser' ? '#ffffff' : strokeColor;

    ctx.lineTo(x, y);
    ctx.stroke();
  };

  const stopDrawing = () => {
    setIsDrawing(false);
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);
  };

  const saveCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas || !onSave) return;

    const dataURL = canvas.toDataURL();
    onSave({ dataURL, timestamp: Date.now() });
  };

  return (
    <div className="bg-white/90 backdrop-blur-lg rounded-lg p-4 shadow-card">
      <div className="flex flex-wrap items-center gap-2 mb-4 pb-4 border-b border-gray-100">
        <div className="flex gap-1">
          {tools.map((toolItem) => {
            const Icon = toolItem.icon;
            return (
              <button
                key={toolItem.id}
                onClick={() => setTool(toolItem.id as any)}
                className={`
                  p-2 rounded-lg transition-colors
                  ${tool === toolItem.id 
                    ? 'bg-primary text-white' 
                    : 'bg-gray-100 text-text-primary hover:bg-gray-200'
                  }
                `}
              >
                <Icon className="w-4 h-4" />
              </button>
            );
          })}
        </div>

        <div className="w-px h-6 bg-gray-200 mx-2" />

        <div className="flex gap-1">
          {colors.map((color) => (
            <button
              key={color}
              onClick={() => setStrokeColor(color)}
              className={`
                w-6 h-6 rounded-full border-2 transition-transform
                ${strokeColor === color ? 'border-gray-400 scale-110' : 'border-gray-200'}
              `}
              style={{ backgroundColor: color }}
            />
          ))}
        </div>

        <div className="w-px h-6 bg-gray-200 mx-2" />

        <button
          onClick={clearCanvas}
          className="px-3 py-1 bg-red-100 text-red-600 rounded-lg text-sm hover:bg-red-200 transition-colors"
        >
          Clear
        </button>

        <button
          onClick={saveCanvas}
          className="flex items-center gap-1 px-3 py-1 bg-accent text-white rounded-lg text-sm hover:bg-accent/90 transition-colors"
        >
          <Save className="w-4 h-4" />
          Save
        </button>
      </div>

      <div className="relative">
        <canvas
          ref={canvasRef}
          width={600}
          height={400}
          className="border border-gray-200 rounded-lg bg-white w-full cursor-crosshair"
          onMouseDown={startDrawing}
          onMouseMove={draw}
          onMouseUp={stopDrawing}
          onMouseLeave={stopDrawing}
          style={{ maxWidth: '100%', height: 'auto' }}
        />

        {variant === 'empty' && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="text-center text-text-secondary">
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <Pen className="w-8 h-8 mx-auto mb-2 opacity-50" />
              </motion.div>
              <p className="text-sm">Start drawing your ideas</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};