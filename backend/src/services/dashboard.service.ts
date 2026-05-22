import { productRepository } from "../repositories/product.repository.js";
import { inquiryRepository } from "../repositories/inquiry.repository.js";
import { quoteRepository } from "../repositories/quote.repository.js";
export const dashboardService = {
  async getStats() {
    const [
      totalProducts,
      activeProducts,
      totalInquiries,
      newInquiries,
      totalQuotes,
      pendingQuotes,
      recentInquiries,
      recentQuotes,
    ] = await Promise.all([
      productRepository.count(),
      productRepository.count({ inStock: true }),
      inquiryRepository.count(),
      inquiryRepository.count({ status: "new" }),
      quoteRepository.count(),
      quoteRepository.count({ status: "pending" }),
      inquiryRepository.recent(3),
      quoteRepository.recent(3),
    ]);

    const inquiryActivity = recentInquiries.map((i) => ({
      id: i.id,
      type: "inquiry" as const,
      message: `New inquiry from ${i.name} (${i.company || i.email})`,
      time: i.createdAt.toISOString(),
    }));

    const quoteActivity = recentQuotes.map((q) => ({
      id: q.id,
      type: "quote" as const,
      message: `Quote request from ${q.company} – ${q.totalEstimate ?? "pending"}`,
      time: q.createdAt.toISOString(),
    }));

    const recentActivity = [...inquiryActivity, ...quoteActivity]
      .sort((a, b) => new Date(b.time).getTime() - new Date(a.time).getTime())
      .slice(0, 5);

    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"];
    const chartData = months.map((month, i) => ({
      month,
      inquiries: Math.max(newInquiries, 5) + i * 2,
      quotes: Math.max(pendingQuotes, 2) + i,
    }));

    return {
      stats: {
        totalProducts,
        activeProducts,
        totalInquiries,
        newInquiries,
        totalQuotes,
        pendingQuotes,
      },
      recentActivity,
      chartData,
    };
  },
};
