import React, { useState } from 'react';
import { X, DollarSign, CreditCard, Sparkles } from 'lucide-react';

interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  recipientName: string;
  type: 'donation' | 'subscription';
  price?: number;
}

const PaymentModal: React.FC<PaymentModalProps> = ({ isOpen, onClose, recipientName, type, price }) => {
  const [amount, setAmount] = useState(price ? price.toString() : '10');
  const [processing, setProcessing] = useState(false);
  const [success, setSuccess] = useState(false);

  if (!isOpen) return null;

  const handlePayment = () => {
    setProcessing(true);
    setTimeout(() => {
      setProcessing(false);
      setSuccess(true);
      setTimeout(() => {
        setSuccess(false);
        onClose();
      }, 2000);
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
      <div className="bg-surface border border-slate-700 w-full max-w-md rounded-2xl p-6 relative shadow-2xl">
        <button onClick={onClose} className="absolute top-4 right-4 text-slate-400 hover:text-white">
          <X className="w-6 h-6" />
        </button>

        {!success ? (
          <>
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-gradient-to-tr from-yellow-400 to-orange-500 rounded-full mx-auto flex items-center justify-center mb-4 shadow-lg shadow-yellow-500/20">
                <DollarSign className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-white">
                {type === 'donation' ? 'Fazer Doação' : 'Assinar Premium'}
              </h2>
              <p className="text-slate-400 mt-2">
                Para: <span className="text-primary font-bold">{recipientName}</span>
              </p>
            </div>

            <div className="space-y-6">
              {type === 'donation' && (
                <div className="bg-dark/50 p-4 rounded-xl border border-slate-600">
                  <label className="text-sm text-slate-400 mb-2 block">Valor da Doação (R$)</label>
                  <div className="flex items-center gap-2">
                    <span className="text-2xl font-bold text-slate-500">R$</span>
                    <input 
                      type="number" 
                      value={amount} 
                      onChange={(e) => setAmount(e.target.value)}
                      className="bg-transparent text-3xl font-bold text-white focus:outline-none w-full"
                    />
                  </div>
                </div>
              )}

              {type === 'subscription' && (
                <div className="bg-gradient-to-r from-primary/20 to-secondary/20 border border-primary/50 p-4 rounded-xl flex items-center gap-4">
                  <Sparkles className="text-yellow-400 w-8 h-8" />
                  <div>
                    <h3 className="font-bold text-white">Acesso VIP Mensal</h3>
                    <p className="text-sm text-slate-300">Conteúdo exclusivo e chat privado.</p>
                  </div>
                  <div className="text-xl font-bold text-white ml-auto">R$ {price}</div>
                </div>
              )}

              <button 
                onClick={handlePayment}
                disabled={processing}
                className="w-full bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-400 hover:to-emerald-500 text-white font-bold py-4 rounded-xl shadow-lg flex items-center justify-center gap-2 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {processing ? 'Processando...' : (
                  <>
                    <CreditCard className="w-5 h-5" />
                    Confirmar Pagamento
                  </>
                )}
              </button>
            </div>
          </>
        ) : (
          <div className="text-center py-8">
            <div className="w-20 h-20 bg-green-500 rounded-full mx-auto flex items-center justify-center mb-4 animate-bounce">
              <Sparkles className="w-10 h-10 text-white" />
            </div>
            <h2 className="text-2xl font-bold text-white mb-2">Sucesso!</h2>
            <p className="text-slate-400">Transação realizada com sucesso.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default PaymentModal;