import type { Layout, PlotData } from "plotly.js";
import Plot from "react-plotly.js";
import { useMemo } from "react";
import type { Product } from "../types";

type SalesDashboardViewProps = {
  products: Product[];
  onSelectProduct: (productId: string) => void;
};

const donutLayout: Partial<Layout> = {
  height: 320,
  margin: { t: 30, b: 30, l: 10, r: 10 },
  paper_bgcolor: "transparent",
  plot_bgcolor: "transparent",
  font: { color: "#e5e7eb" },
  showlegend: true,
  legend: { orientation: "h" },
};

const numberFormatter = (value: number) =>
  value.toLocaleString("en-US", { style: "currency", currency: "USD" });

type ProductWithProfit = Product & { profit: number };

const SalesDashboardView = ({ products, onSelectProduct }: SalesDashboardViewProps) => {
  const productsWithProfit = useMemo<ProductWithProfit[]>(
    () =>
      products.map((product) => ({
        ...product,
        profit: (product.price - product.cost) * product.sales.total,
      })),
    [products]
  );

  const topSellingProducts = useMemo(
    () => [...productsWithProfit].sort((a, b) => b.sales.total - a.sales.total).slice(0, 10),
    [productsWithProfit]
  );

  const topProfitableProducts = useMemo(
    () => [...productsWithProfit].sort((a, b) => b.profit - a.profit).slice(0, 10),
    [productsWithProfit]
  );

  const categorySummary = Object.values(
    products.reduce<Record<string, { category: string; sales: number; profit: number }>>(
      (acc, product) => {
        const profit = (product.price - product.cost) * product.sales.total;
        acc[product.category] ??= { category: product.category, sales: 0, profit: 0 };
        acc[product.category].sales += product.sales.total;
        acc[product.category].profit += profit;
        return acc;
      },
      {}
    )
  ).sort((a, b) => a.category.localeCompare(b.category));

  const genderSales = products.reduce<Record<string, number>>((acc, product) => {
    const key =
      product.gender === "womens" ? "Women" : product.gender === "mens" ? "Men" : "Unisex";
    acc[key] = (acc[key] ?? 0) + product.sales.total;
    return acc;
  }, {});

  const categorySales = products.reduce<Record<string, number>>((acc, product) => {
    acc[product.category] = (acc[product.category] ?? 0) + product.sales.total;
    return acc;
  }, {});

  const genderPie: Partial<PlotData> = {
    type: "pie",
    hole: 0.5,
    values: Object.values(genderSales),
    labels: Object.keys(genderSales),
    marker: { colors: ["#22d3ee", "#a855f7", "#f472b6"] },
    hovertemplate: "%{label}: %{value} orders<extra></extra>",
  };

  const categoryPie: Partial<PlotData> = {
    type: "pie",
    hole: 0.5,
    labels: Object.keys(categorySales),
    values: Object.values(categorySales),
    marker: { colors: ["#10b981", "#f97316", "#facc15", "#60a5fa", "#fb7185", "#2dd4bf"] },
    hovertemplate: "%{label}: %{value} orders<extra></extra>",
  };

  return (
    <section className="space-y-6 rounded-xl bg-neutral/60 p-6 shadow-lg">
      <div className="space-y-2">
        <p className="text-xs uppercase tracking-[0.25em] text-cyan-300">Sales Dashboard</p>
        <h2 className="text-2xl font-semibold text-base-100">Operational insights</h2>
        <p className="text-base-200/90">
          Review sales performance by product and category. Product names navigate to the detailed
          product view for a closer look at performance.
        </p>
      </div>

      {products.length === 0 ? (
        <div className="alert alert-info bg-neutral text-base-100">
          <span>Sales data is loading. Please return once products have finished loading.</span>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="flex flex-col gap-3 rounded-lg border border-white/5 bg-base-100/5 p-4">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-base-100">Top 10 selling products</h3>
                <span className="badge badge-outline">Sales #</span>
              </div>

              <div className="overflow-x-auto">
                <table className="table w-full text-sm">
                  <thead>
                    <tr className="text-left text-base-300">
                      <th>Name</th>
                      <th>Gender</th>
                      <th>Category</th>
                      <th className="text-right">Sales #</th>
                      <th className="text-right">Profit $</th>
                    </tr>
                  </thead>
                  <tbody>
                    {topSellingProducts.map((product) => (
                      <tr key={product.id} className="hover:bg-base-100/10">
                        <td>
                          <button
                            type="button"
                            className="text-cyan-300 hover:underline"
                            onClick={() => onSelectProduct(product.id)}
                          >
                            {product.name}
                          </button>
                        </td>
                        <td className="capitalize text-base-200">{product.gender}</td>
                        <td className="text-base-200">{product.category}</td>
                        <td className="text-right font-semibold text-base-100">
                          {product.sales.total.toLocaleString()}
                        </td>
                        <td className="text-right font-semibold text-base-100">
                          {numberFormatter(product.profit)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="flex flex-col gap-3 rounded-lg border border-white/5 bg-base-100/5 p-4">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-base-100">Top 10 profitable products</h3>
                <span className="badge badge-outline">Profit $</span>
              </div>

              <div className="overflow-x-auto">
                <table className="table w-full text-sm">
                  <thead>
                    <tr className="text-left text-base-300">
                      <th>Name</th>
                      <th>Gender</th>
                      <th>Category</th>
                      <th className="text-right">Sales #</th>
                      <th className="text-right">Profit $</th>
                    </tr>
                  </thead>
                  <tbody>
                    {topProfitableProducts.map((product) => (
                      <tr key={product.id} className="hover:bg-base-100/10">
                        <td>
                          <button
                            type="button"
                            className="text-cyan-300 hover:underline"
                            onClick={() => onSelectProduct(product.id)}
                          >
                            {product.name}
                          </button>
                        </td>
                        <td className="capitalize text-base-200">{product.gender}</td>
                        <td className="text-base-200">{product.category}</td>
                        <td className="text-right font-semibold text-base-100">
                          {product.sales.total.toLocaleString()}
                        </td>
                        <td className="text-right font-semibold text-base-100">
                          {numberFormatter(product.profit)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <div className="flex flex-col gap-3 rounded-lg border border-white/5 bg-base-100/5 p-4">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-base-100">Sales + profit by category</h3>
                <span className="badge badge-outline badge-success">Totals</span>
              </div>
              <div className="overflow-x-auto">
                <table className="table w-full text-sm">
                  <thead>
                    <tr className="text-left text-base-300">
                      <th>Category</th>
                      <th className="text-right">Sales #</th>
                      <th className="text-right">Profit $</th>
                    </tr>
                  </thead>
                  <tbody>
                    {categorySummary.map((category) => (
                      <tr key={category.category} className="hover:bg-base-100/10">
                        <td className="text-base-200">{category.category}</td>
                        <td className="text-right font-semibold text-base-100">
                          {category.sales.toLocaleString()}
                        </td>
                        <td className="text-right font-semibold text-base-100">
                          {numberFormatter(category.profit)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="space-y-6">
              <div className="rounded-lg border border-white/5 bg-base-100/5 p-4">
                <div className="flex items-center justify-between">
                  <span className="badge badge-info badge-outline">Gender</span>
                </div>

                <div className="h-72">
                  <Plot
                    data={[genderPie] as Partial<PlotData>[]}
                    layout={{ ...donutLayout, title: "Sales mix" } as Partial<Layout>}
                    config={{ displayModeBar: false, responsive: true }}
                    style={{ width: "100%", height: "100%" }}
                    useResizeHandler
                  />
                </div>
              </div>

              <div className="rounded-lg border border-white/5 bg-base-100/5 p-4">
                <div className="flex items-center justify-between">

                  <span className="badge badge-success badge-outline">Category</span>
                </div>
                <div className="h-72">
                  <Plot
                    data={[categoryPie] as Partial<PlotData>[]}
                    layout={{ ...donutLayout, title: "Category mix" } as Partial<Layout>}
                    config={{ displayModeBar: false, responsive: true }}
                    style={{ width: "100%", height: "100%" }}
                    useResizeHandler
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default SalesDashboardView;
