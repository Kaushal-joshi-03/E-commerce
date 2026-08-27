import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Package,
  PlusCircle,
  Search,
  Edit,
  Trash2,
  Eye,
  CheckCircle2,
  AlertTriangle,
} from 'lucide-react';
import { sellerApi } from '../../api/seller.api';
import { Container } from '../../components/layout/Container';
import { SellerSidebar } from '../../components/layout/SellerSidebar';
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell, TableEmpty } from '../../components/ui/Table';
import { Button } from '../../components/ui/Button';
import { toast } from '../../components/ui/Toast';
import { formatPrice } from '../../utils/formatPrice';

export const MyProducts = () => {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  const fetchProducts = async () => {
    try {
      const res = await sellerApi.getSellerProducts();
      setProducts(res || []);
    } catch (err) {
      console.error('Failed to load seller products', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleDelete = async (id, name) => {
    if (!window.confirm(`Are you sure you want to delete "${name}"?`)) return;
    try {
      await sellerApi.deleteProduct(id);
      toast.success(`Product "${name}" deleted.`);
      fetchProducts();
    } catch (err) {
      toast.error(err.message || 'Failed to delete');
    }
  };

  const handleStockUpdate = async (id, newStock) => {
    try {
      await sellerApi.updateProduct(id, { stock: Number(newStock) });
      toast.success('Inventory level updated.');
      fetchProducts();
    } catch (err) {
      toast.error(err.message || 'Failed to update stock');
    }
  };

  const filtered = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.brand.toLowerCase().includes(search.toLowerCase()) ||
    p.category.toLowerCase().includes(search.toLowerCase())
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
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200">
              <div>
                <h1 className="text-2xl font-black text-slate-900 tracking-tight">
                  Product Inventory
                </h1>
                <p className="text-xs sm:text-sm text-slate-500 mt-1">
                  Manage product details, pricing, and live inventory allocations
                </p>
              </div>

              <Link to="/seller/products/new">
                <Button variant="primary" size="md" leftIcon={<PlusCircle className="w-4 h-4" />}>
                  Create New Listing
                </Button>
              </Link>
            </div>

            {/* Search Bar */}
            <div className="flex items-center gap-3">
              <div className="relative flex-1">
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search your inventory by product name, brand, or SKU..."
                  className="w-full bg-white text-xs font-semibold pl-9 pr-4 py-2.5 rounded-2xl border border-slate-200 focus:border-indigo-500 outline-none shadow-xs"
                />
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3 pointer-events-none" />
              </div>
            </div>

            {/* Inventory Data Table */}
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Product</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead>Price</TableHead>
                  <TableHead>Stock Level</TableHead>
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
                  filtered.map((prod) => (
                    <TableRow key={prod.id}>
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <img
                            src={prod.images?.[0] || 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=100'}
                            alt={prod.name}
                            className="w-12 h-12 rounded-xl object-cover border border-slate-100 shrink-0"
                          />
                          <div className="min-w-0 max-w-xs">
                            <p className="text-xs font-bold text-slate-900 truncate">{prod.name}</p>
                            <span className="text-[11px] text-slate-400">{prod.brand}</span>
                          </div>
                        </div>
                      </TableCell>

                      <TableCell>
                        <span className="text-xs font-semibold text-slate-600">
                          {prod.categoryName || prod.category}
                        </span>
                      </TableCell>

                      <TableCell>
                        <span className="text-xs font-black text-slate-900">
                          {formatPrice(prod.price)}
                        </span>
                      </TableCell>

                      <TableCell>
                        <div className="flex items-center gap-2">
                          <input
                            type="number"
                            min={0}
                            defaultValue={prod.stock}
                            onBlur={(e) => handleStockUpdate(prod.id, e.target.value)}
                            className={`w-16 text-xs font-black px-2 py-1 rounded-lg border text-center outline-none ${
                              prod.stock < 10
                                ? 'border-amber-300 bg-amber-50 text-amber-900'
                                : 'border-slate-200 bg-white'
                            }`}
                          />
                          {prod.stock < 10 && (
                            <span title="Low stock warning">
                              <AlertTriangle className="w-3.5 h-3.5 text-amber-500" />
                            </span>
                          )}
                        </div>
                      </TableCell>

                      <TableCell className="text-right">
                        <div className="flex items-center justify-end gap-2">
                          <Link
                            to={`/product/${prod.slug}`}
                            className="p-1.5 text-slate-400 hover:text-slate-700 rounded-lg hover:bg-slate-100"
                            title="View in store"
                          >
                            <Eye className="w-4 h-4" />
                          </Link>
                          <Link
                            to={`/seller/products/edit/${prod.id}`}
                            className="p-1.5 text-slate-400 hover:text-indigo-600 rounded-lg hover:bg-indigo-50"
                            title="Edit"
                          >
                            <Edit className="w-4 h-4" />
                          </Link>
                          <button
                            type="button"
                            onClick={() => handleDelete(prod.id, prod.name)}
                            className="p-1.5 text-slate-400 hover:text-rose-600 rounded-lg hover:bg-rose-50 cursor-pointer"
                            title="Delete"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableEmpty colSpan={5} title="No inventory items found" />
                )}
              </TableBody>
            </Table>
          </div>
        </div>
      </Container>
    </div>
  );
};

export default MyProducts;
