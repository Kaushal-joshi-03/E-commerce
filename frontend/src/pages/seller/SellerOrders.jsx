import React, { useState, useEffect } from 'react';
import { ShoppingBag, Truck, CheckCircle2, Search, Edit3, ArrowRight } from 'lucide-react';
import { sellerApi } from '../../api/seller.api';
import { Container } from '../../components/layout/Container';
import { SellerSidebar } from '../../components/layout/SellerSidebar';
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell, TableEmpty } from '../../components/ui/Table';
import { StatusBadge } from '../../components/dashboard/StatusBadge';
import { Modal } from '../../components/ui/Modal';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { toast } from '../../components/ui/Toast';
import { formatPrice } from '../../utils/formatPrice';

export const SellerOrders = () => {
  const [orders, setOrders] = useState([]);
  const [search, setSearch] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  // Status Modal
  const [activeOrder, setActiveOrder] = useState(null);
  const [newStatus, setNewStatus] = useState('SHIPPED');
  const [statusNote, setStatusNote] = useState('');

  const fetchOrders = async () => {
    try {
      const res = await sellerApi.getSellerOrders();
      setOrders(res || []);
    } catch (err) {
      console.error('Failed to load seller orders', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const handleOpenStatusModal = (ord) => {
    setActiveOrder(ord);
    setNewStatus(ord.status);
    setStatusNote('');
  };

  const handleUpdateStatus = async () => {
    if (!activeOrder) return;
    try {
      await sellerApi.updateOrderStatus(activeOrder.id, newStatus, statusNote);
      toast.success(`Order #${activeOrder.id} status updated to ${newStatus}`);
      setActiveOrder(null);
      fetchOrders();
    } catch (err) {
      toast.error(err.message || 'Failed to update order status');
    }
  };

  const filtered = orders.filter((o) =>
    o.id.toLowerCase().includes(search.toLowerCase()) ||
    o.shippingAddress?.name?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="py-8 sm:py-12">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-3">
            <SellerSidebar />
          </div>

          <div className="lg:col-span-9 space-y-6">
            {/* Header */}
            <div className="pb-6 border-b border-slate-200">
              <h1 className="text-2xl font-black text-slate-900 tracking-tight">
                Order Fulfillment Queue
              </h1>
              <p className="text-xs sm:text-sm text-slate-500 mt-1">
                Process customer orders, assign shipping carriers, and track delivery
              </p>
            </div>

            {/* Search */}
            <div className="relative">
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search orders by Order ID or Recipient Name..."
                className="w-full bg-white text-xs font-semibold pl-9 pr-4 py-2.5 rounded-2xl border border-slate-200 focus:border-indigo-500 outline-none shadow-xs"
              />
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3 pointer-events-none" />
            </div>

            {/* Table */}
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Order ID & Date</TableHead>
                  <TableHead>Customer / Dest.</TableHead>
                  <TableHead>Items</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {isLoading ? (
                  <tr>
                    <td colSpan={6} className="py-12 text-center">
                      <div className="w-8 h-8 rounded-full border-2 border-indigo-600 border-t-transparent animate-spin mx-auto" />
                    </td>
                  </tr>
                ) : filtered.length > 0 ? (
                  filtered.map((ord) => (
                    <TableRow key={ord.id}>
                      <TableCell>
                        <span className="font-bold text-xs text-slate-900 block">{ord.id}</span>
                        <span className="text-[10px] text-slate-400">
                          {new Date(ord.createdAt).toLocaleDateString()}
                        </span>
                      </TableCell>

                      <TableCell>
                        <span className="text-xs font-bold text-slate-900 block truncate max-w-[140px]">
                          {ord.shippingAddress?.name}
                        </span>
                        <span className="text-[11px] text-slate-400">
                          {ord.shippingAddress?.city}, {ord.shippingAddress?.state}
                        </span>
                      </TableCell>

                      <TableCell>
                        <span className="text-xs font-semibold text-slate-700">
                          {ord.items?.length} items
                        </span>
                      </TableCell>

                      <TableCell>
                        <span className="text-xs font-black text-slate-900">
                          {formatPrice(ord.totalAmount)}
                        </span>
                      </TableCell>

                      <TableCell>
                        <StatusBadge status={ord.status} />
                      </TableCell>

                      <TableCell className="text-right">
                        <Button
                          variant="outline"
                          size="xs"
                          onClick={() => handleOpenStatusModal(ord)}
                          leftIcon={<Edit3 className="w-3 h-3" />}
                        >
                          Dispatch Status
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableEmpty colSpan={6} title="No seller orders found" />
                )}
              </TableBody>
            </Table>
          </div>
        </div>
      </Container>

      {/* Update Status Modal */}
      <Modal
        isOpen={Boolean(activeOrder)}
        onClose={() => setActiveOrder(null)}
        title="Update Dispatch Status"
        subtitle={`Order #${activeOrder?.id}`}
        size="md"
        footer={
          <>
            <Button variant="outline" size="sm" onClick={() => setActiveOrder(null)}>
              Cancel
            </Button>
            <Button variant="primary" size="sm" onClick={handleUpdateStatus}>
              Save Status
            </Button>
          </>
        }
      >
        <div className="space-y-4">
          <div>
            <label className="text-xs font-bold text-slate-800 block mb-1.5">
              Select Fulfillment Stage
            </label>
            <select
              value={newStatus}
              onChange={(e) => setNewStatus(e.target.value)}
              className="w-full text-xs font-semibold px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-indigo-500 outline-none bg-white"
            >
              <option value="PROCESSING">PROCESSING (Confirmed & Packing)</option>
              <option value="SHIPPED">SHIPPED (In Transit)</option>
              <option value="OUT_FOR_DELIVERY">OUT FOR DELIVERY (Courier Dispatched)</option>
              <option value="DELIVERED">DELIVERED (Fulfilled)</option>
              <option value="CANCELLED">CANCELLED (Restocked)</option>
            </select>
          </div>

          <Input
            label="Tracking or Activity Note"
            value={statusNote}
            onChange={(e) => setStatusNote(e.target.value)}
            placeholder="e.g. Package picked up by FedEx Express (TRK-9812738US)"
          />
        </div>
      </Modal>
    </div>
  );
};

export default SellerOrders;
