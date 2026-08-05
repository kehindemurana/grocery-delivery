import { prisma } from "../config/prisma.js";
// Helper function to calculate discount percentage
const calculateDiscount = (price, originalPrice) => {
    const orig = originalPrice ?? 0;
    return orig > price ? Math.round(((orig - price) / orig) * 100) : 0;
};
// GET /api/products
export const getProducts = async (req, res) => {
    try {
        const { category, search, minPrice, maxPrice, sort, isOrganic, page = "1", limit = "20", } = req.query;
        const pageNumber = parseInt(page, 10) || 1;
        const pageSize = parseInt(limit, 10) || 20;
        const skip = (pageNumber - 1) * pageSize;
        // 1. Build Prisma dynamic query filter conditions
        const where = {};
        if (category) {
            where.category = {
                equals: category,
                mode: "insensitive",
            };
        }
        if (search) {
            where.OR = [
                { name: { contains: search, mode: "insensitive" } },
                { description: { contains: search, mode: "insensitive" } },
            ];
        }
        if (minPrice || maxPrice) {
            where.price = {};
            if (minPrice)
                where.price.gte = Number(minPrice);
            if (maxPrice)
                where.price.lte = Number(maxPrice);
        }
        if (isOrganic !== undefined) {
            where.isOrganic = isOrganic === "true";
        }
        // 2. Sorting Logic
        const orderBy = {};
        if (sort === "price-low") {
            orderBy.price = "asc";
        }
        else if (sort === "price-high") {
            orderBy.price = "desc";
        }
        else {
            orderBy.createdAt = "desc";
        }
        // 3. Fetch products & total count concurrently
        const [products, totalProducts] = await Promise.all([
            prisma.product.findMany({
                where,
                orderBy,
                skip,
                take: pageSize,
            }),
            prisma.product.count({ where }),
        ]);
        // 4. Compute discount percentage for each product
        const productsWithDiscount = products.map((p) => ({
            ...p,
            discount: calculateDiscount(p.price, p.originalPrice),
        }));
        const totalPages = Math.ceil(totalProducts / pageSize);
        return res.status(200).json({
            success: true,
            count: productsWithDiscount.length,
            totalProducts,
            totalPages,
            currentPage: pageNumber,
            products: productsWithDiscount,
        });
    }
    catch (error) {
        console.error("Error in getProducts controller:", error);
        return res.status(500).json({
            success: false,
            message: "Internal server error.",
        });
    }
};
// GET /api/products/flash-deals
export const getFlashDeals = async (req, res) => {
    try {
        // Query items where originalPrice exists and is greater than 0
        const products = await prisma.product.findMany({
            where: {
                originalPrice: {
                    gt: 0,
                },
            },
            take: 20,
            orderBy: {
                createdAt: "desc",
            },
        });
        // Compute discounts and filter out items where price isn't lower than originalPrice
        const flashDeals = products
            .map((p) => ({
            ...p,
            discount: calculateDiscount(p.price, p.originalPrice),
        }))
            .filter((p) => p.discount > 0)
            .slice(0, 10);
        return res.status(200).json({
            success: true,
            count: flashDeals.length,
            products: flashDeals,
        });
    }
    catch (error) {
        console.error("Error in getFlashDeals controller:", error);
        return res.status(500).json({
            success: false,
            message: "Internal server error.",
        });
    }
};
// GET /api/products/:id
export const getProduct = async (req, res) => {
    try {
        const { id } = req.params;
        const product = await prisma.product.findUnique({
            where: { id: id },
        });
        if (!product) {
            return res.status(404).json({
                success: false,
                message: "Product not found.",
            });
        }
        const discount = calculateDiscount(product.price, product.originalPrice);
        return res.status(200).json({
            success: true,
            product: { ...product, discount },
        });
    }
    catch (error) {
        console.error("Error in getProduct controller:", error);
        return res.status(500).json({
            success: false,
            message: "Internal server error.",
        });
    }
};
// POST /api/products
export const createProduct = async (req, res) => {
    try {
        const product = await prisma.product.create({
            data: req.body,
        });
        return res.status(201).json({
            success: true,
            product,
        });
    }
    catch (error) {
        console.error("Error in createProduct controller:", error);
        return res.status(400).json({
            success: false,
            message: "Failed to create product. Check request payload.",
        });
    }
};
// PUT /api/products/:id
export const updateProduct = async (req, res) => {
    try {
        const { id } = req.params;
        const product = await prisma.product.update({
            where: { id: id },
            data: req.body,
        });
        return res.status(200).json({
            success: true,
            product,
        });
    }
    catch (error) {
        console.error("Error in updateProduct controller:", error);
        return res.status(400).json({
            success: false,
            message: "Failed to update product.",
        });
    }
};
// DELETE /api/products/:id
export const deleteProduct = async (req, res) => {
    try {
        const { id } = req.params;
        await prisma.product.delete({
            where: { id: id },
        });
        return res.status(200).json({
            success: true,
            message: "Product deleted successfully.",
        });
    }
    catch (error) {
        console.error("Error in deleteProduct controller:", error);
        return res.status(400).json({
            success: false,
            message: "Failed to delete product.",
        });
    }
};
