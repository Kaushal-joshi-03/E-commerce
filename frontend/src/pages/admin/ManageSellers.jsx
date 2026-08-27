import React, { useState, useEffect } from 'react';
import { Building2, Check, X, Search, Star } from 'lucide-react';
import { adminApi } from '../../api/admin.api';
import { Container } from '../../components/layout/Container';
import { AdminSidebar } from '../../components/layout/AdminSidebar';
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell, TableEmpty } from '../../components/ui/Table';
import { StatusBadge } from '../../components/dashboard/StatusBadge';
import { Button } from '../../components/ui/Button';
import { toast } from '../../components/ui/Toast';
import { formatPrice } from '../../utils/formatPrice';

export const ManageSellers = () => {
  const [sellers, setSellers] = useState([]);
  const [search, setSearch] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  const fetchSellers = async () => {
    try {
      const res = await adminApi.getAllSellers();
      setSellers(res || []);
    } catch (err) {
      console.error('Failed to load sellers', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchSellers();
  }, []);

  const handleVerify = async (sellerId, decision) => {
    try {
      await adminApi.verifySeller(sellerId, decision);
      toast.success(`Seller status updated to ${decision}`);
      fetchSellers();
    } catch (err) {
      toast.error(err.message || 'Verification update failed');
    }
  };

  const filtered = sellers.filter((s) =>
    s.storeName.toLowerCase().includes(search.toLowerCase()) ||
    s.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="py-8 sm:py-12">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-3">
            <AdminSidebar />
          </div>

          <div className="lg:col-span-9 space-y-6">
            <div className="pb-6 border-b border-slate-200">
              <h1 className="text-2xl font-black text-slate-900 tracking-tight">
                Seller Onboarding & KYC Verification
              </h1>
              <p className="text-xs sm:text-sm text-slate-500 mt-1">
                Approve merchant marketplace store requests and audit store health
              </p>
            </div>

            <div className="relative">
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search sellers by store or contact name..."
                className="w-full bg-white text-xs font-semibold pl-9 pr-4 py-2.5 rounded-2xl border border-slate-200 focus:border-indigo-500 outline-none shadow-xs"
              />
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3 pointer-events-none" />
            </div>

            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Store & Merchant</TableHead>
                  <TableHead>Catalog Items</TableHead>
                  <TableHead>Store Revenue</TableHead>
                  <TableHead>KYC Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {isLoading ? (
                  <tr>
                    <td colSpan={5} className="py-12 text-center">
                      <div className="w-8 h-8 rounded-full border-2 border-indigo-600 border-t-transparent animate-spin mx-auto" />
                    </td>
                  </tr>
                ) : filtered.length > 0 ? (
                  filtered.map((sel) => (
                    <TableRow key={sel.id}>
                      <TableCell>
                        <div className="min-w-0">
                          <p className="text-xs font-bold text-slate-900">{sel.storeName}</p>
                          <span className="text-[11px] text-slate-400">
                            {sel.name} • {sel.email}
                          </span>
                        </div>
                      </TableCell>

                      <TableCell>
                        <span className="text-xs font-semibold text-slate-700">
                          {sel.productsCount || 0} products
                        </span>
                      </TableCell>

                      <TableCell>
                        <span className="text-xs font-black text-slate-900">
                          {formatPrice(sel.revenue || 0)}
                        </span>
                      </TableCell>

                      <TableCell>
                        <StatusBadge status={sel.status} type="seller" />
                      </TableCell>

                      <TableCell className="text-right">
                        {sel.status === 'PENDING' ? (
                          <div className="flex items-center justify-end gap-1.5">
                            <Button
                              variant="success"
                              size="xs"
                              onClick={() => handleVerify(sel.id, 'VERIFIED')}
                              leftIcon={<Check className="w-3 h-3" />}
                            >
                              Approve
                            </Button>
                            <Button
                              variant="danger"
                              size="xs"
                              onClick={() => handleVerify(sel.id, 'REJECTED')}
                              leftIcon={<X className="w-3 h-3" />}
                            >
                              Reject
                            </Button>
                          </div>
                        ) : sel.status === 'VERIFIED' ? (
                          <Button
                            variant="danger"
                            size="xs"
                            onClick={() => handleVerify(sel.id, 'SUSPENDED')}
                          >
                            Suspend
                          </Button>
                        ) : (
                          <Button
                            variant="primary"
                            size="xs"
                            onClick={() => handleVerify(sel.id, 'VERIFIED')}
                          >
                            Re-verify
                          </Button>
                        )}
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableEmpty colSpan={5} title="No sellers found" />
                )}
              </TableBody>
            </Table>
          </div>
        </div>
      </Container>
    </div>
  );
};

export default ManageSellers;
