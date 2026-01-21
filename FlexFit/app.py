# app.py - Updated Backend
from flask import Flask, request, jsonify, send_from_directory
from flask_sqlalchemy import SQLAlchemy
from datetime import datetime
import json
import os

app = Flask(__name__, static_folder='.', template_folder='.')
app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///flexfit.db'
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False

db = SQLAlchemy(app)

# ===== DATABASE MODELS =====

# Booking Model (Existing)
class Booking(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(100), nullable=False)
    email = db.Column(db.String(100), nullable=False)
    phone = db.Column(db.String(20))
    class_type = db.Column(db.String(50), nullable=False)
    trainer_level = db.Column(db.String(20), nullable=False)
    session_count = db.Column(db.Integer, nullable=False)
    total_price = db.Column(db.Float, nullable=False)
    booking_date = db.Column(db.DateTime, nullable=False)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    order_type = db.Column(db.String(20), default='booking')
    status = db.Column(db.String(20), default='pending')
    
    def to_dict(self):
        return {
            'id': self.id,
            'type': self.order_type if hasattr(self, 'order_type') else 'booking',
            'name': self.name,
            'email': self.email,
            'phone': self.phone or '',
            'class_type': self.class_type,
            'trainer_level': self.trainer_level,
            'session_count': self.session_count,
            'total_price': float(self.total_price),
            'total': float(self.total_price),  # Add this for compatibility
            'booking_date': self.booking_date.strftime('%Y-%m-%d') if self.booking_date else '',
            'created_at': self.created_at.strftime('%Y-%m-%d %H:%M') if self.created_at else '',
            'status': self.status or 'pending'  # Default for bookings
        }
# Supplement Order Model (New)
class SupplementOrder(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    order_id = db.Column(db.String(20), unique=True, nullable=False)
    name = db.Column(db.String(100), nullable=False)
    email = db.Column(db.String(100), nullable=False)
    phone = db.Column(db.String(20))
    address = db.Column(db.Text, nullable=False)
    payment_method = db.Column(db.String(20), nullable=False)
    items = db.Column(db.Text, nullable=False)  # JSON string of items
    subtotal = db.Column(db.Float, nullable=False)
    shipping = db.Column(db.Float, nullable=False)
    discount = db.Column(db.Float, default=0)
    total = db.Column(db.Float, nullable=False)
    status = db.Column(db.String(20), default='pending')  # pending, processing, shipped, delivered
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    order_type = db.Column(db.String(20), default='supplement')
    
    def to_dict(self):
        return {
            'id': self.id,
            'type': self.order_type if hasattr(self, 'order_type') else 'supplement',
            'order_id': self.order_id,
            'name': self.name,
            'email': self.email,
            'phone': self.phone or '',
            'address': self.address,
            'payment_method': self.payment_method,
            'items': json.loads(self.items) if self.items else [],
            'subtotal': float(self.subtotal),
            'shipping': float(self.shipping),
            'discount': float(self.discount),
            'total': float(self.total),
            'status': self.status or 'pending',
            'created_at': self.created_at.strftime('%Y-%m-%d %H:%M') if self.created_at else ''
        }

# Equipment Order Model (New)
class EquipmentOrder(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    order_id = db.Column(db.String(20), unique=True, nullable=False)
    name = db.Column(db.String(100), nullable=False)
    email = db.Column(db.String(100), nullable=False)
    phone = db.Column(db.String(20), nullable=False)
    address = db.Column(db.Text, nullable=False)
    delivery_date = db.Column(db.DateTime, nullable=False)
    assembly_option = db.Column(db.String(50), nullable=False)
    payment_method = db.Column(db.String(20), nullable=False)
    items = db.Column(db.Text, nullable=False)  # JSON string of items
    subtotal = db.Column(db.Float, nullable=False)
    shipping = db.Column(db.Float, nullable=False)
    discount = db.Column(db.Float, default=0)
    total = db.Column(db.Float, nullable=False)
    status = db.Column(db.String(20), default='pending')  # pending, scheduled, delivered, assembled
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    order_type = db.Column(db.String(20), default='equipment')
    
    def to_dict(self):
        return {
            'id': self.id,
            'type': self.order_type if hasattr(self, 'order_type') else 'equipment',
            'order_id': self.order_id,
            'name': self.name,
            'email': self.email,
            'phone': self.phone or '',
            'address': self.address,
            'delivery_date': self.delivery_date.strftime('%Y-%m-%d') if self.delivery_date else '',
            'assembly_option': self.assembly_option,
            'payment_method': self.payment_method,
            'items': json.loads(self.items) if self.items else [],
            'subtotal': float(self.subtotal),
            'shipping': float(self.shipping),
            'discount': float(self.discount),
            'total': float(self.total),
            'status': self.status or 'pending',
            'created_at': self.created_at.strftime('%Y-%m-%d %H:%M') if self.created_at else ''
        }

# ===== CREATE TABLES =====
with app.app_context():
    db.create_all()
    print("✅ Database initialized!")

# ===== HELPER FUNCTIONS =====
def generate_order_id(prefix):
    import random
    import string
    chars = string.ascii_uppercase + string.digits
    random_str = ''.join(random.choices(chars, k=6))
    return f"{prefix}-{random_str}"

# ===== FRONTEND ROUTES =====
@app.route('/')
def index():
    return send_from_directory('.', 'index.html')

@app.route('/<path:path>')
def serve_static(path):
    return send_from_directory('.', path)

# ===== API ROUTES =====

# Health check
@app.route('/api/health')
def health():
    return jsonify({'status': 'ok', 'timestamp': datetime.utcnow().isoformat()})

# Existing booking API
@app.route('/api/book', methods=['POST'])
def book_session():
    try:
        data = request.get_json()
        
        if not data.get('name') or not data.get('email') or not data.get('class_type'):
            return jsonify({'error': 'Missing required fields'}), 400
        
        booking_date = datetime.strptime(data['date'], '%Y-%m-%d')
        
        booking = Booking(
            name=data['name'],
            email=data['email'],
            phone=data.get('phone', ''),
            class_type=data['class_type'],
            trainer_level=data['trainer_level'],
            session_count=int(data['session_count']),
            total_price=float(data['total_price']),
            booking_date=booking_date
        )
        
        db.session.add(booking)
        db.session.commit()
        
        return jsonify({
            'success': True,
            'message': 'Booking confirmed!',
            'booking_id': booking.id,
            'confirmation': f'BK{booking.id:06d}'
        })
        
    except Exception as e:
        db.session.rollback()
        return jsonify({'error': str(e)}), 500

# New supplement order API
@app.route('/api/order/supplement', methods=['POST'])
def order_supplement():
    try:
        data = request.get_json()
        
        # Validate required fields
        required = ['name', 'email', 'address', 'payment_method', 'items', 'subtotal', 'shipping', 'total']
        for field in required:
            if not data.get(field):
                return jsonify({'error': f'Missing required field: {field}'}), 400
        
        # Generate unique order ID
        order_id = generate_order_id('SUP')
        
        # Create supplement order
        order = SupplementOrder(
            order_id=order_id,
            name=data['name'],
            email=data['email'],
            phone=data.get('phone', ''),
            address=data['address'],
            payment_method=data['payment_method'],
            items=json.dumps(data['items']),
            subtotal=float(data['subtotal']),
            shipping=float(data['shipping']),
            discount=float(data.get('discount', 0)),
            total=float(data['total'])
        )
        
        db.session.add(order)
        db.session.commit()
        
        return jsonify({
            'success': True,
            'message': 'Supplement order placed successfully!',
            'order_id': order_id,
            'order_number': order.id
        })
        
    except Exception as e:
        db.session.rollback()
        return jsonify({'error': str(e)}), 500

# New equipment order API
@app.route('/api/order/equipment', methods=['POST'])
def order_equipment():
    try:
        data = request.get_json()
        
        # Validate required fields
        required = ['name', 'email', 'phone', 'address', 'delivery_date', 
                   'assembly_option', 'payment_method', 'items', 'subtotal', 'shipping', 'total']
        for field in required:
            if not data.get(field):
                return jsonify({'error': f'Missing required field: {field}'}), 400
        
        # Generate unique order ID
        order_id = generate_order_id('EQP')
        
        # Parse delivery date
        delivery_date = datetime.strptime(data['delivery_date'], '%Y-%m-%d')
        
        # Create equipment order
        order = EquipmentOrder(
            order_id=order_id,
            name=data['name'],
            email=data['email'],
            phone=data['phone'],
            address=data['address'],
            delivery_date=delivery_date,
            assembly_option=data['assembly_option'],
            payment_method=data['payment_method'],
            items=json.dumps(data['items']),
            subtotal=float(data['subtotal']),
            shipping=float(data['shipping']),
            discount=float(data.get('discount', 0)),
            total=float(data['total'])
        )
        
        db.session.add(order)
        db.session.commit()
        
        return jsonify({
            'success': True,
            'message': 'Equipment order placed successfully!',
            'order_id': order_id,
            'order_number': order.id
        })
        
    except Exception as e:
        db.session.rollback()
        return jsonify({'error': str(e)}), 500

# Get all orders (bookings + supplements + equipment)
# @app.route('/api/orders', methods=['GET'])
# def get_all_orders():
    try:
        # Get all bookings
        bookings = Booking.query.order_by(Booking.created_at.desc()).all()
        
        # Get all supplement orders
        supplement_orders = SupplementOrder.query.order_by(SupplementOrder.created_at.desc()).all()
        
        # Get all equipment orders
        equipment_orders = EquipmentOrder.query.order_by(EquipmentOrder.created_at.desc()).all()
        
        # Combine all orders
        all_orders = []
        
        # Add bookings
        for booking in bookings:
            order_data = booking.to_dict()
            order_data['display_id'] = f'BK{booking.id:06d}'
            all_orders.append(order_data)
        
        # Add supplement orders
        for order in supplement_orders:
            order_data = order.to_dict()
            order_data['display_id'] = order.order_id
            all_orders.append(order_data)
        
        # Add equipment orders
        for order in equipment_orders:
            order_data = order.to_dict()
            order_data['display_id'] = order.order_id
            all_orders.append(order_data)
        
        # Sort by creation date (newest first)
        all_orders.sort(key=lambda x: x['created_at'], reverse=True)
        
        # Calculate stats
        total_orders = len(all_orders)
        total_revenue = sum(order['total'] for order in all_orders)
        
        # Count by type
        booking_count = len(bookings)
        supplement_count = len(supplement_orders)
        equipment_count = len(equipment_orders)
        
        return jsonify({
            'success': True,
            'orders': all_orders,
            'stats': {
                'total_orders': total_orders,
                'total_revenue': round(total_revenue, 2),
                'booking_count': booking_count,
                'supplement_count': supplement_count,
                'equipment_count': equipment_count,
                'avg_order_value': round(total_revenue / total_orders, 2) if total_orders > 0 else 0
            }
        })
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500


@app.route('/api/orders', methods=['GET'])
def get_all_orders():
    try:
        # Get all bookings
        bookings = Booking.query.order_by(Booking.created_at.desc()).all()
        
        # Get all supplement orders
        supplement_orders = SupplementOrder.query.order_by(SupplementOrder.created_at.desc()).all()
        
        # Get all equipment orders
        equipment_orders = EquipmentOrder.query.order_by(EquipmentOrder.created_at.desc()).all()
        
        # Combine all orders
        all_orders = []
        
        # Add bookings
        for booking in bookings:
            try:
                order_data = booking.to_dict()
                order_data['display_id'] = f'BK{booking.id:06d}'
                order_data['total'] = float(booking.total_price)  # Ensure it's float
                all_orders.append(order_data)
            except Exception as e:
                print(f"Error processing booking {booking.id}: {e}")
                continue
        
        # Add supplement orders
        for order in supplement_orders:
            try:
                order_data = order.to_dict()
                order_data['display_id'] = order.order_id
                order_data['total'] = float(order.total)  # Ensure it's float
                all_orders.append(order_data)
            except Exception as e:
                print(f"Error processing supplement order {order.id}: {e}")
                continue
        
        # Add equipment orders
        for order in equipment_orders:
            try:
                order_data = order.to_dict()
                order_data['display_id'] = order.order_id
                order_data['total'] = float(order.total)  # Ensure it's float
                all_orders.append(order_data)
            except Exception as e:
                print(f"Error processing equipment order {order.id}: {e}")
                continue
        
        # Sort by creation date (newest first)
        try:
            all_orders.sort(key=lambda x: x['created_at'], reverse=True)
        except:
            # If sorting fails, just use as is
            pass
        
        # Calculate stats - with safe handling
        total_orders = len(all_orders)
        
        total_revenue = 0
        for order in all_orders:
            try:
                total_revenue += float(order.get('total', 0))
            except:
                pass
        
        # Count by type
        booking_count = len(bookings)
        supplement_count = len(supplement_orders)
        equipment_count = len(equipment_orders)
        
        return jsonify({
            'success': True,
            'orders': all_orders,
            'stats': {
                'total_orders': total_orders,
                'total_revenue': round(total_revenue, 2),
                'booking_count': booking_count,
                'supplement_count': supplement_count,
                'equipment_count': equipment_count,
                'avg_order_value': round(total_revenue / total_orders, 2) if total_orders > 0 else 0
            }
        })
        
    except Exception as e:
        print(f"Error in /api/orders: {e}")
        import traceback
        traceback.print_exc()
        return jsonify({'error': str(e)}), 500


# Get specific order by ID
@app.route('/api/order/<string:order_id>', methods=['GET'])
def get_order(order_id):
    try:
        # Try to find in bookings
        if order_id.startswith('BK'):
            booking_id = int(order_id[2:])
            booking = Booking.query.get(booking_id)
            if booking:
                return jsonify({'success': True, 'order': booking.to_dict()})
        
        # Try supplement orders
        supplement_order = SupplementOrder.query.filter_by(order_id=order_id).first()
        if supplement_order:
            return jsonify({'success': True, 'order': supplement_order.to_dict()})
        
        # Try equipment orders
        equipment_order = EquipmentOrder.query.filter_by(order_id=order_id).first()
        if equipment_order:
            return jsonify({'success': True, 'order': equipment_order.to_dict()})
        
        return jsonify({'error': 'Order not found'}), 404
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

# Delete order
@app.route('/api/order/<string:order_id>', methods=['DELETE'])
def delete_order(order_id):
    try:
        # Try to find in bookings
        if order_id.startswith('BK'):
            booking_id = int(order_id[2:])
            booking = Booking.query.get(booking_id)
            if booking:
                db.session.delete(booking)
                db.session.commit()
                return jsonify({'success': True, 'message': 'Booking deleted'})
        
        # Try supplement orders
        supplement_order = SupplementOrder.query.filter_by(order_id=order_id).first()
        if supplement_order:
            db.session.delete(supplement_order)
            db.session.commit()
            return jsonify({'success': True, 'message': 'Supplement order deleted'})
        
        # Try equipment orders
        equipment_order = EquipmentOrder.query.filter_by(order_id=order_id).first()
        if equipment_order:
            db.session.delete(equipment_order)
            db.session.commit()
            return jsonify({'success': True, 'message': 'Equipment order deleted'})
        
        return jsonify({'error': 'Order not found'}), 404
        
    except Exception as e:
        db.session.rollback()
        return jsonify({'error': str(e)}), 500

# Update order status
# @app.route('/api/order/<string:order_id>/status', methods=['PUT'])
# def update_order_status(order_id):
#     try:
#         data = request.get_json()
#         new_status = data.get('status')
        
#         if not new_status:
#             return jsonify({'error': 'Status is required'}), 400
        
#         # Try supplement orders
#         supplement_order = SupplementOrder.query.filter_by(order_id=order_id).first()
#         if supplement_order:
#             supplement_order.status = new_status
#             db.session.commit()
#             return jsonify({'success': True, 'message': 'Status updated'})
        
#         # Try equipment orders
#         equipment_order = EquipmentOrder.query.filter_by(order_id=order_id).first()
#         if equipment_order:
#             equipment_order.status = new_status
#             db.session.commit()
#             return jsonify({'success': True, 'message': 'Status updated'})
        
#         return jsonify({'error': 'Order not found'}), 404
        
#     except Exception as e:
#         db.session.rollback()
#         return jsonify({'error': str(e)}), 500


@app.route('/api/order/<string:order_id>/status', methods=['PUT'])
def update_order_status(order_id):
    try:
        data = request.get_json()
        new_status = data.get('status')
        
        if not new_status:
            return jsonify({'error': 'Status is required'}), 400
        
        # Try bookings
        if order_id.startswith('BK'):
            try:
                booking_id = int(order_id[2:])
                booking = Booking.query.get(booking_id)
                if booking:
                    # Add status field to Booking model if it doesn't exist
                    if hasattr(booking, 'status'):
                        booking.status = new_status
                    else:
                        # If no status field, we can add it to a notes field or just accept
                        # For now, we'll create a status attribute if it doesn't exist
                        booking.status = new_status
                    db.session.commit()
                    return jsonify({'success': True, 'message': 'Booking status updated'})
            except ValueError:
                pass  # Not a valid booking ID
        
        # Try supplement orders
        supplement_order = SupplementOrder.query.filter_by(order_id=order_id).first()
        if supplement_order:
            supplement_order.status = new_status
            db.session.commit()
            return jsonify({'success': True, 'message': 'Supplement order status updated'})
        
        # Try equipment orders
        equipment_order = EquipmentOrder.query.filter_by(order_id=order_id).first()
        if equipment_order:
            equipment_order.status = new_status
            db.session.commit()
            return jsonify({'success': True, 'message': 'Equipment order status updated'})
        
        return jsonify({'error': 'Order not found'}), 404
        
    except Exception as e:
        db.session.rollback()
        return jsonify({'error': str(e)}), 500





# Admin dashboard (keep existing for compatibility)
@app.route('/admin')
def admin():
    try:
        with open('admin.html', 'r', encoding='utf-8') as f:
            return f.read()
    except:
        return """
        <!DOCTYPE html>
        <html>
        <head>
            <title>FlexFit Admin</title>
        </head>
        <body>
            <h1>FlexFit Admin</h1>
            <p><a href="/admin-dashboard.html">Go to Enhanced Admin Dashboard</a></p>
        </body>
        </html>
        """

# New enhanced admin dashboard
@app.route('/admin-dashboard')
def admin_dashboard():
    try:
        # We'll create this HTML file next
        with open('admin-dashboard.html', 'r', encoding='utf-8') as f:
            return f.read()
    except:
        return """
        <!DOCTYPE html>
        <html>
        <head>
            <title>FlexFit Admin Dashboard</title>
        </head>
        <body>
            <h1>Enhanced Admin Dashboard</h1>
            <p>Dashboard HTML file will be created.</p>
        </body>
        </html>
        """

if __name__ == '__main__':
    print("\n" + "="*50)
    print("🚀 Starting FlexFit Server...")
    print("="*50)
    print("📊 Frontend: http://localhost:5000")
    print("💊 Supplements: http://localhost:5000/supplements.html")
    print("🏋️ Equipment: http://localhost:5000/equipment.html")
    print("👨‍💼 Admin Panel: http://localhost:5000/admin")
    print("📡 API Endpoints:")
    print("   POST /api/book - Book fitness class")
    print("   POST /api/order/supplement - Order supplements")
    print("   POST /api/order/equipment - Order equipment")
    print("   GET  /api/orders - Get all orders")
    print("="*50 + "\n")
    app.run(debug=True, port=5000)
    
    
    
    
    
