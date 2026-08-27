import React, { useState, useEffect } from 'react';
import { RotateCcw, Check, X, Search, ShieldCheck } from 'lucide-react';
import { sellerApi } from '../../api/seller.api';
import { Container } from '../../components/layout/Container';
import { SellerSidebar } from '../../components/layout/SellerSidebar';
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell, TableEmpty } from '../../components/ui/Table';
import { StatusBadge } from '../../components/dashboard/StatusBadge';
import { Button } from '../../components/ui/Button';
import { toast } from '../../components/ui/Toast';
import { formatPrice } from '../../utils/formatPrice';

export const SellerReturns = () => {
  const [returns, setReturns] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchReturns = async () => {
    try {
      const res = await sellerApi.getSellerReturns();
      setReturns(res || []);
    } catch (err) {
      console.error('Failed to load returns', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchReturns();
  }, []);

  const handleAction = async (returnId, action) => {
    try {
      await sellerApi.handleReturnRequest(returnId, action);
      toast.success(`Return #${returnId} has been ${action}ed.`);
      fetchReturns();
    } catch (err) {
      toast.error(err.message || 'Action failed');
    }
  };

  return (
    <div className="py-8 sm:py-12">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-3">
            <SellerSidebar />
          </div>

          <div className="lg:col-span-9 space-y-6">
            <div className="pb-6 border-b border-slate-200">
              <h1 className="text-2xl font-black text-slate-900 tracking-tight">
                Returns Inspection & Approvals
              </h1>
              <p className="text-xs sm:text-sm text-slate-500 mt-1">
                Inspect customer returned merchandise and release refund balances
              </p>
            </div>

            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Return ID</TableHead>
                  <TableHead>Product</TableHead>
                  <TableHead>Reason</TableHead>
                  <TableHead>Refund Amount</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {isLoading ? (
                  <tr>
                    <td colSpan={6} className="py-12 text-center">
                      <div className="w-8 h-8 rounded-full border-2 border-indigo-600 border-t-transparent animate-spin mx-auto" />
                    </td>
                  </tr>
                ) : returns.length > 0 ? (
                  returns.map((ret) => (
                    <TableRow key={ret.id}>
                      <TableCell>
                        <span className="font-bold text-xs text-slate-900 block">{ret.id}</span>
                        <span className="text-[10px] text-slate-400">Order #{ret.orderId}</span>
                      </TableCell>

                      <TableCell>
                        <div className="flex items-center gap-2.5 max-w-xs">
                          <img
                            src={ret.productImage || 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=100'}
                            alt={ret.productName}
                            className="w-10 h-10 rounded-xl object-cover border border-slate-100 shrink-0"
                          />
                          <span className="text-xs font-bold text-slate-900 truncate">
                            {ret.productName}
                          </span>
                        </div>
                      </TableCell>

                      <TableCell>
                        <span className="text-xs font-medium text-slate-600">{ret.reason}</span>
                      </TableCell>

                      <TableCell>
                        <span className="text-xs font-black text-emerald-600">
                          {formatPrice(ret.refundAmount)}
                        </span>
                      </TableCell>

                      <TableCell>
                        <StatusBadge status={ret.status} />
                      </TableCell>

                      <TableCell className="text-right">
                        {ret.status === 'RETURN_REQUESTED' ? (
                          <div className="flex items-center justify-end gap-1.5">
                            <Button
                              variant="success"
                              size="xs"
                              onClick={() => handleAction(ret.id, 'approv')}
                              leftIcon={<Check className="w-3 h-3" />}
                            >
                              Approve
                            </Button>
                            <Button
                              variant="danger"
                              size="xs"
                              onClick={() => handleAction(ret.id, 'reject')}
                              leftIcon={<X className="w-3 h-3" />}
                            >
                              Reject
                            </Button>
                          </div>
                        ) : (
                          <span className="text-[11px] font-semibold text-slate-400">Resolved</span>
                        )}
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableEmpty colSpan={6} title="No return requests in queue" />
                )}
              </TableBody>
            </Table>
          </div>
        </div>
      </Container>
    </div>
  );
};

export default SellerReturns;
