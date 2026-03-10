import 'package:flutter/material.dart';
import 'package:lucide_icons/lucide_icons.dart';
import 'package:provider/provider.dart';
import '../providers/order_provider.dart';

class MenuScreen extends StatefulWidget {
  final String tableId;
  const MenuScreen({super.key, required this.tableId});

  @override
  State<MenuScreen> createState() => _MenuScreenState();
}

class _MenuScreenState extends State<MenuScreen> {
  final List<String> categories = ['Recommended', 'Starters', 'Main Course', 'Breads', 'Desserts', 'Drinks'];
  int selectedCategory = 0;
  List<OrderItem> cart = [];

  final List<OrderItem> menuItems = [
    OrderItem(id: 1, name: 'Paneer Tikka Masala', price: 240),
    OrderItem(id: 2, name: 'Dal Tadka Special', price: 180),
    OrderItem(id: 3, name: 'Garlic Naan', price: 60),
    OrderItem(id: 4, name: 'Veg Biryani', price: 290),
  ];

  @override
  Widget build(BuildContext context) {
    final orderProvider = Provider.of<OrderProvider>(context);
    final activeTable = orderProvider.tables[widget.tableId]!;

    return Scaffold(
      backgroundColor: Colors.white,
      appBar: AppBar(
        leading: IconButton(
          icon: const Icon(LucideIcons.chevronLeft, color: Color(0xFF18181B)),
          onPressed: () => Navigator.pop(context),
        ),
        title: Text('MENU - ${widget.tableId}'),
        actions: [
          if (activeTable.isOccupied)
            IconButton(
              icon: const Icon(LucideIcons.receipt, color: Colors.red),
              onPressed: () {
                orderProvider.checkoutTable(widget.tableId);
                Navigator.pop(context);
              },
            ),
        ],
      ),
      body: Column(
        children: [
          // Customer Name & Order Status
          Container(
              margin: const EdgeInsets.symmetric(horizontal: 15, vertical: 10),
              padding: const EdgeInsets.all(15),
              decoration: BoxDecoration(
                color: Colors.white,
                borderRadius: BorderRadius.circular(20),
                border: Border.all(color: Colors.grey[100]!),
                boxShadow: [BoxShadow(color: Colors.black.withOpacity(0.02), blurRadius: 10)],
              ),
              child: Row(
                mainAxisAlignment: MainAxisAlignment.between,
                children: [
                  Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                       Text(
                         activeTable.items.isEmpty ? 'NEW ORDER' : 'ACTIVE ORDER',
                         style: const TextStyle(fontSize: 9, fontWeight: FontWeight.black, color: Colors.orange, letterSpacing: 1.2),
                       ),
                       const SizedBox(height: 2),
                       Text(
                         activeTable.customerName ?? 'Guest ${widget.tableId}',
                         style: const TextStyle(fontWeight: FontWeight.w900, fontSize: 16, fontStyle: FontStyle.italic),
                       ),
                    ],
                  ),
                  if (activeTable.items.isNotEmpty)
                    Text(
                      '₹${orderProvider.getTableTotal(widget.tableId).toInt()}',
                      style: const TextStyle(fontWeight: FontWeight.w900, fontSize: 16, color: Colors.grey),
                    )
                ],
              ),
            ),

          // Categories
          SizedBox(
            height: 60,
            child: ListView.builder(
              scrollDirection: Axis.horizontal,
              padding: const EdgeInsets.symmetric(horizontal: 15),
              itemCount: categories.length,
              itemBuilder: (context, index) {
                final isSelected = selectedCategory == index;
                return GestureDetector(
                  onTap: () => setState(() => selectedCategory = index),
                  child: Container(
                    margin: const EdgeInsets.symmetric(horizontal: 5, vertical: 10),
                    padding: const EdgeInsets.symmetric(horizontal: 20),
                    decoration: BoxDecoration(
                      color: isSelected ? Colors.orange : Colors.grey[100],
                      borderRadius: BorderRadius.circular(30),
                    ),
                    child: Center(
                      child: Text(
                        categories[index],
                        style: TextStyle(
                          color: isSelected ? Colors.white : Colors.grey[600],
                          fontWeight: FontWeight.bold,
                          fontSize: 13,
                        ),
                      ),
                    ),
                  ),
                );
              },
            ),
          ),
          
          // Menu Items
          Expanded(
            child: ListView.builder(
              padding: const EdgeInsets.symmetric(horizontal: 20, vertical: 10),
              itemCount: menuItems.length,
              itemBuilder: (context, index) {
                final item = menuItems[index];
                return Container(
                  margin: const EdgeInsets.bottom(15),
                  padding: const EdgeInsets.all(12),
                  decoration: BoxDecoration(
                    color: Colors.white,
                    borderRadius: BorderRadius.circular(20),
                    border: Border.all(color: Colors.grey[100]!),
                  ),
                  child: Row(
                    children: [
                      Container(
                        width: 50,
                        height: 50,
                        decoration: BoxDecoration(
                          color: Colors.orange.withOpacity(0.05),
                          borderRadius: BorderRadius.circular(12),
                        ),
                        child: const Icon(LucideIcons.utensils, color: Colors.orange, size: 20),
                      ),
                      const SizedBox(width: 15),
                      Expanded(
                        child: Column(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            Text(
                              item.name,
                              style: const TextStyle(fontWeight: FontWeight.w800, fontSize: 13),
                            ),
                            const SizedBox(height: 2),
                            Text(
                              '₹${item.price.toInt()}',
                              style: const TextStyle(fontWeight: FontWeight.w900, color: Colors.orange, fontSize: 13),
                            ),
                          ],
                        ),
                      ),
                      IconButton(
                        icon: const Icon(LucideIcons.plusCircle, color: Colors.orange, size: 28),
                        onPressed: () {
                          setState(() {
                            cart.add(item);
                          });
                        },
                      )
                    ],
                  ),
                );
              },
            ),
          ),
        ],
      ),
      bottomNavigationBar: cart.isEmpty ? null : Container(
        padding: const EdgeInsets.symmetric(horizontal: 20, vertical: 15),
        decoration: BoxDecoration(
          color: Colors.white,
          boxShadow: [BoxShadow(color: Colors.black.withOpacity(0.05), blurRadius: 20, offset: const Offset(0, -5))],
        ),
        child: ElevatedButton(
          onPressed: () {
            orderProvider.addItemToTable(widget.tableId, cart);
            Navigator.pop(context);
            ScaffoldMessenger.of(context).showSnackBar(
              const SnackBar(
                content: Text('KOT sent to kitchen!', style: TextStyle(fontWeight: FontWeight.bold)), 
                backgroundColor: Colors.zinc-900,
                behavior: SnackBarBehavior.floating,
                shape: RoundedRectangleBorder(borderRadius: BorderRadius.all(Radius.circular(10))),
              ),
            );
          },
          style: ElevatedButton.styleFrom(
            backgroundColor: const Color(0xFF18181B),
            padding: const EdgeInsets.symmetric(vertical: 20),
            shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(18)),
            elevation: 10,
            shadowColor: Colors.black.withOpacity(0.3),
          ),
          child: Row(
            mainAxisAlignment: MainAxisAlignment.center,
            children: [
              const Text('SEND TO KITCHEN', style: TextStyle(color: Colors.white, fontWeight: FontWeight.w900, fontSize: 14, letterSpacing: 1.1)),
              const SizedBox(width: 10),
              Container(
                padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 4),
                decoration: BoxDecoration(color: Colors.orange, borderRadius: BorderRadius.circular(8)),
                child: Text('${cart.length} NEW', style: const TextStyle(color: Colors.white, fontSize: 10, fontWeight: FontWeight.black)),
              )
            ],
          ),
        ),
      ),
    );
  }
}
