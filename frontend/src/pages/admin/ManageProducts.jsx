import React, { useState, useEffect } from 'react';
import { Package, Search, Star, Eye, Trash2, CheckCircle2 } from 'lucide-react';
import { adminApi } from '../../api/admin.api';
import { Container } from '../../components/layout/Container';
import { AdminSidebar } from '../../components/layout/AdminSidebar';
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell, TableEmpty } from '../../components/ui/Table';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { toast } from '../../components/ui/Toast';
import { formatPrice } from '../../utils/formatPrice';

export const ManageProducts = () => {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  const fetchProducts = async () => {
    try {
      const res = await adminApi.getPlatformProducts();
      setProducts(res || []);
    } catch (err) {
      console.error('Failed to load platform products', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleToggleFeatured = (id) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, isFeatured: !p.isFeatured } : p))
    );
    toast.success('Product showcase status updated.');
  };

  const filtered = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.brand.toLowerCase().includes(search.toLowerCase())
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
                Global Catalog Moderation
              </h1>
              <p className="text-xs sm:text-sm text-slate-500 mt-1">
                Audit marketplace listings, feature flagships, and monitor inventory levels
              </p>
            </div>

            <div className="relative">
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search catalog by title, brand, or category..."
                className="w-full bg-white text-xs font-semibold pl-9 pr-4 py-2.5 rounded-2xl border border-slate-200 focus:border-indigo-500 outline-none shadow-xs"
              />
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3 pointer-events-none" />
            </div>

            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Listing</TableHead>
                  <TableHead>Seller / Brand</TableHead>
                  <TableHead>Price</TableHead>
                  <TableHead>Featured Status</TableHead>
                  <TableHead className="text-right">Action</TableHead>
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
                  filtered.map((prod) => (
                    <TableRow key={prod.id}>
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <img
                            src={prod.images?.[0] || 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=100'}
                            alt={prod.name}
                            className="w-11 h-11 rounded-xl object-cover border border-slate-100 shrink-0"
                          />
                          <div className="min-w-0 max-w-xs">
                            <p className="text-xs font-bold text-slate-900 truncate">{prod.name}</p>
                            <span className="text-[11px] text-slate-400">{prod.categoryName}</span>
                          </div>
                        </div>
                      </TableCell>

                      <TableCell>
                        <span className="text-xs font-bold text-slate-800 block">{prod.brand}</span>
                        <span className="text-[11px] text-slate-400">{prod.seller?.name}</span>
                      </TableCell>

                      <TableCell>
                        <span className="text-xs font-black text-slate-900">
                          {formatPrice(prod.price)}
                        </span>
                      </TableCell>

                      <TableCell>
                        <button
                          type="button"
                          onClick={() => handleToggleFeatured(prod.id)}
                          className="cursor-pointer"
                        >
                          <Badge
                            variant={prod.isFeatured ? 'primary' : 'neutral'}
                            size="sm"
                          >
                            {prod.isFeatured ? 'Featured Spotlight' : 'Standard'}
                          </Badge>
                        </button>
                      </TableCell>

                      <TableCell className="text-right">
                        <Button
                          variant="ghost"
                          size="xs"
                          onClick={() => handleToggleFeatured(prod.id)}
                        >
                          {prod.isFeatured ? 'Unpin' : 'Feature'}
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableEmpty colSpan={5} title="No listings found" />
                )}
              </TableBody>
            </Table>
          </div>
        </div>
      </Container>
    </div>
  );
};

export default ManageProducts;
