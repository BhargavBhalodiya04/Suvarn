import 'package:flutter/material.dart';
import 'package:lucide_icons/lucide_icons.dart';
import 'package:provider/provider.dart';
import 'menu_screen.dart';
import '../providers/order_provider.dart';

class TablesScreen extends StatelessWidget {
  const TablesScreen({super.key});

  void _showNameDialog(BuildContext context, OrderProvider provider, String tableId) {
    String name = "";
    showDialog(
      context: context,
      builder: (context) => AlertDialog(
        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(24)),
        title: const Text('CUSTOMER DETAILS', style: TextStyle(fontWeight: FontWeight.w900, fontSize: 18)),
        content: Column(
          mainAxisSize: MainAxisSize.min,
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Text('Table $tableId', style: const TextStyle(fontWeight: FontWeight.bold, color: Colors.orange, fontSize: 12)),
            const SizedBox(height: 15),
            const Text(
              'Customer Name / Note', 
              style: TextStyle(color: Colors.black, fontWeight: FontWeight.w900, fontSize: 10, letterSpacing: 1.2)
            ),
            const SizedBox(height: 8),
            TextField(
              style: const TextStyle(color: Colors.black, fontWeight: FontWeight.bold),
              decoration: InputDecoration(
                hintText: 'Enter Customer Name (Optional)',
                hintStyle: const TextStyle(fontSize: 14),
                border: OutlineInputBorder(borderRadius: BorderRadius.circular(15), borderSide: BorderSide(color: Colors.grey[200]!)),
                filled: true,
                fillColor: Colors.grey[50],
              ),
              onChanged: (val) => name = val,
            ),
          ],
        ),
        actions: [
          TextButton(
            onPressed: () {
              provider.startOrder(tableId, name.isEmpty ? 'Guest $tableId' : name);
              Navigator.pop(context);
              Navigator.push(
                context,
                MaterialPageRoute(builder: (context) => MenuScreen(tableId: tableId)),
              );
            },
            child: const Text('START ORDER', style: TextStyle(fontWeight: FontWeight.w900, color: Colors.orange)),
          ),
        ],
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    final orderProvider = Provider.of<OrderProvider>(context);
    final tables = orderProvider.tables;

    return Scaffold(
      backgroundColor: const Color(0xFFF8FAFC),
      appBar: AppBar(
        leading: IconButton(
          icon: const Icon(LucideIcons.chevronLeft, color: Color(0xFF18181B)),
          onPressed: () => Navigator.maybePop(context),
        ),
        title: const Text('SELECT TABLE'),
        actions: [
          IconButton(
            icon: const Icon(LucideIcons.user, color: Colors.orange),
            onPressed: () {},
          ),
          const SizedBox(width: 8),
        ],
      ),
      body: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Container(
            padding: const EdgeInsets.all(20),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  'Good Morning, Rahul',
                  style: TextStyle(
                    fontSize: 24,
                    fontWeight: FontWeight.w800,
                    color: Colors.grey[800],
                  ),
                ),
                const Text(
                  'Take a new order or manage tables.',
                  style: TextStyle(color: Colors.grey, fontWeight: FontWeight.w500),
                ),
              ],
            ),
          ),
          Expanded(
            child: GridView.builder(
              padding: const EdgeInsets.symmetric(horizontal: 20),
              gridDelegate: const SliverGridDelegateWithFixedCrossAxisCount(
                crossAxisCount: 2,
                crossAxisSpacing: 15,
                mainAxisSpacing: 15,
                childAspectRatio: 0.9,
              ),
              itemCount: tables.length,
              itemBuilder: (context, index) {
                final tableId = 'T-${index + 1}';
                final table = tables[tableId]!;
                final isOccupied = table.isOccupied;
                
                return GestureDetector(
                  onTap: () {
                    if (isOccupied) {
                      Navigator.push(
                        context,
                        MaterialPageRoute(builder: (context) => MenuScreen(tableId: tableId)),
                      );
                    } else {
                      _showNameDialog(context, orderProvider, tableId);
                    }
                  },
                  child: Container(
                    padding: const EdgeInsets.all(12),
                    decoration: BoxDecoration(
                      color: isOccupied ? Colors.white : Colors.orange,
                      borderRadius: BorderRadius.circular(24),
                      boxShadow: [
                        BoxShadow(
                          color: isOccupied 
                              ? Colors.black.withOpacity(0.05) 
                              : Colors.orange.withOpacity(0.3),
                          blurRadius: 15,
                          offset: const Offset(0, 8),
                        )
                      ],
                      border: isOccupied 
                          ? Border.all(color: Colors.orange.withOpacity(0.2), width: 2) 
                          : null,
                    ),
                    child: Column(
                      mainAxisAlignment: MainAxisAlignment.center,
                      children: [
                        Icon(
                          LucideIcons.armchair,
                          color: isOccupied ? Colors.orange : Colors.white,
                          size: 28,
                        ),
                        const SizedBox(height: 10),
                        Text(
                          'TABLE ${index + 1}',
                          style: TextStyle(
                            fontSize: 16,
                            fontWeight: FontWeight.w900,
                            color: isOccupied ? Colors.grey[800] : Colors.white,
                          ),
                        ),
                        if (table.customerName != null)
                           Text(
                             table.customerName!.toUpperCase(),
                             textAlign: TextAlign.center,
                             maxLines: 1,
                             overflow: TextOverflow.ellipsis,
                             style: TextStyle(
                               fontSize: 10,
                               fontWeight: FontWeight.w900,
                               color: isOccupied ? Colors.orange[800] : Colors.white,
                             ),
                           ),
                        const SizedBox(height: 8),
                        Container(
                          padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 4),
                          decoration: BoxDecoration(
                             color: isOccupied ? Colors.orange : Colors.orange[600],
                             borderRadius: BorderRadius.circular(12),
                          ),
                          child: Text(
                            isOccupied ? '${table.items.length} ACTIVE' : 'AVAILABLE',
                            style: const TextStyle(
                              fontSize: 8,
                              fontWeight: FontWeight.w900,
                              letterSpacing: 1.0,
                              color: Colors.white,
                            ),
                          ),
                        ),
                      ],
                    ),
                  ),
                );
              },
            ),
          ),
        ],
      ),
    );
  }
}
