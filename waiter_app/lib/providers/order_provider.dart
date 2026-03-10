import 'package:flutter/material.dart';

class OrderItem {
  final int id;
  final String name;
  final double price;
  String? instruction; // Added instruction field

  OrderItem({
    required this.id, 
    required this.name, 
    required this.price,
    this.instruction,
  });

  // Create a copy of the item with a new instruction
  OrderItem copyWith({String? instruction}) {
    return OrderItem(
      id: id,
      name: name,
      price: price,
      instruction: instruction ?? this.instruction,
    );
  }
}

class TableOrder {
  final String tableId;
  String? customerName;
  final List<OrderItem> items;
  bool isOccupied;

  TableOrder({
    required this.tableId,
    this.customerName,
    required this.items,
    this.isOccupied = false,
  });
}

class OrderProvider with ChangeNotifier {
  final Map<String, TableOrder> _tables = {
    'T-1': TableOrder(tableId: 'T-1', items: []),
    'T-2': TableOrder(tableId: 'T-2', items: [], isOccupied: true, customerName: 'Mr. Sharma'),
    'T-3': TableOrder(tableId: 'T-3', items: []),
    'T-4': TableOrder(tableId: 'T-4', items: []),
    'T-5': TableOrder(tableId: 'T-5', items: [], isOccupied: true, customerName: 'Family 4'),
    'T-6': TableOrder(tableId: 'T-6', items: []),
  };

  Map<String, TableOrder> get tables => _tables;

  void startOrder(String tableId, String name) {
    if (_tables.containsKey(tableId)) {
      _tables[tableId]!.isOccupied = true;
      _tables[tableId]!.customerName = name;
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
      _tables[tableId]!.isOccupied = false;
      _tables[tableId]!.customerName = null;
      notifyListeners();
    }
  }

  double getTableTotal(String tableId) {
    if (!_tables.containsKey(tableId)) return 0;
    return _tables[tableId]!.items.fold(0, (sum, item) => sum + item.price);
  }
}
