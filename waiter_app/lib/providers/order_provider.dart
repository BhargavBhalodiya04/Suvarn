import 'package:flutter/material.dart';

class OrderItem {
  final int id;
  final String name;
  final double price;

  OrderItem({required this.id, required this.name, required this.price});
}

class TableOrder {
  final String tableId;
  String? customerName;
  final List<OrderItem> items;
  bool isOccupied;

  TableOrder({required this.tableId, this.customerName, List<OrderItem>? items})
      : items = items ?? [],
        isOccupied = (items != null && items.isNotEmpty) || customerName != null;
}

class OrderProvider extends ChangeNotifier {
  final Map<String, TableOrder> _tables = {
    for (var i = 1; i <= 10; i++) 'T-$i': TableOrder(tableId: 'T-$i'),
  };

  Map<String, TableOrder> get tables => _tables;

  void startOrder(String tableId, String? name) {
    if (_tables.containsKey(tableId)) {
      _tables[tableId]!.customerName = name;
      _tables[tableId]!.isOccupied = true;
      notifyListeners();
    }
  }

  void addItemToTable(String tableId, List<OrderItem> newItems) {
    if (_tables.containsKey(tableId)) {
      _tables[tableId]!.items.addAll(newItems);
      _tables[tableId]!.isOccupied = true;
      notifyListeners();
    }
  }

  void checkoutTable(String tableId) {
    if (_tables.containsKey(tableId)) {
      _tables[tableId]!.items.clear();
      _tables[tableId]!.customerName = null;
      _tables[tableId]!.isOccupied = false;
      notifyListeners();
    }
  }

  double getTableTotal(String tableId) {
    if (!_tables.containsKey(tableId)) return 0;
    return _tables[tableId]!.items.fold(0, (sum, item) => sum + item.price);
  }
}
