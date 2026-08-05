import { NextResponse } from 'next/server';
import connectToDatabase from '@/lib/mongodb';
import Product from '@/models/Product';
import Category from '@/models/Category';
import Brand from '@/models/Brand';
import AffiliateNetwork from '@/models/AffiliateNetwork';
import ClickTrack from '@/models/ClickTrack';
import Blog from '@/models/Blog';

export async function GET() {
  try {
    await connectToDatabase();

    const [
      totalProducts,
      totalCategories,
      totalBrands,
      totalNetworks,
      totalBlogs,
      totalClicks
    ] = await Promise.all([
      Product.countDocuments(),
      Category.countDocuments(),
      Brand.countDocuments(),
      AffiliateNetwork.countDocuments(),
      Blog.countDocuments(),
      ClickTrack.countDocuments()
    ]);

    // Aggregate recent clicks by day for chart
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

    const clicksTrend = await ClickTrack.aggregate([
      { $match: { clickTimestamp: { $gte: sevenDaysAgo } } },
      {
        $group: {
          _id: { $dateToString: { format: "%Y-%m-%d", date: "$clickTimestamp" } },
          clicks: { $sum: 1 }
        }
      },
      { $sort: { _id: 1 } }
    ]);

    // Format for Recharts
    const formattedTrend = clicksTrend.map(item => ({
      name: item._id.substring(5), // MM-DD
      clicks: item.clicks
    }));

    return NextResponse.json({
      stats: {
        totalProducts,
        totalCategories,
        totalBrands,
        totalNetworks,
        totalBlogs,
        totalClicks
      },
      clicksTrend: formattedTrend
    });
  } catch (error) {
    console.error('Dashboard Stats Error:', error);
    return NextResponse.json({ error: 'Failed to fetch dashboard statistics' }, { status: 500 });
  }
}
