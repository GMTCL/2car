import React, { useState, useEffect } from 'react';
import { Modal, Form, DatePicker, TimePicker, InputNumber, Checkbox, Card, Alert, Button, Divider, Space, Input  } from 'antd';
import { CheckCircleOutlined } from '@ant-design/icons';
const { TextArea } = Input;
import moment from 'moment';
import 'moment/locale/th';

export default function BookingReturnModal({ visible, booking, onClose, onComplete }) {
    const [form] = Form.useForm();
    const [confirmLoading, setConfirmLoading] = useState(false);

    useEffect(() => {
        if (visible && booking) {
            // ตั้งค่าเริ่มต้นสำหรับฟอร์ม
            form.setFieldsValue({
                return_date: moment(),
                return_time: moment(),
                return_mileage: booking.initial_mileage + Math.floor(Math.random() * 500) + 50, // สุ่มเลขไมล์ที่ใช้ไป
                refund_amount: booking.deposit_amount, // ตั้งค่าเริ่มต้นให้คืนเงินมัดจำเต็มจำนวน
                has_damage: false,
                damage_description: ''
            });
        }
    }, [visible, booking, form]);

    const handleSubmit = async () => {
        try {
            const values = await form.validateFields();

            setConfirmLoading(true);

            // รวมวันที่และเวลา
            const returnDateTime = moment(values.return_date)
                .hour(values.return_time.hour())
                .minute(values.return_time.minute())
                .format('YYYY-MM-DD HH:mm');

            // สร้างข้อมูลที่อัพเดต
            const updatedBooking = {
                ...booking,
                status: 'completed',
                return_date: returnDateTime,
                return_mileage: values.return_mileage,
                has_damage: values.has_damage,
                damage_description: values.has_damage ? values.damage_description : null,
                refund_amount: values.refund_amount
            };

            // จำลองการส่งข้อมูลไป API
            setTimeout(() => {
                setConfirmLoading(false);
                // ส่งข้อมูลที่อัพเดตกลับไปที่ parent component
                onComplete(updatedBooking);
            }, 1500);
        } catch (error) {
            console.error('Validation failed:', error);
        }
    };

    // ไม่แสดง Modal ถ้ายังไม่มีข้อมูล booking
    if (!booking) return null;

    return (
        <Modal
            title={booking.status === 'completed' ? "รายละเอียดการคืนรถ" : "บันทึกการคืนรถ"}
            open={visible}
            onCancel={onClose}
            footer={booking.status === 'completed' ? [
                <Button key="back" onClick={onClose}>
                    ปิด
                </Button>
            ] : [
                <Button key="back" onClick={onClose}>
                    ยกเลิก
                </Button>,
                <Button
                    key="submit"
                    type="primary"
                    loading={confirmLoading}
                    onClick={handleSubmit}
                >
                    บันทึกข้อมูล
                </Button>
            ]}
            width={800}
        >
            <div className="space-y-4">
                <BookingInfoCard booking={booking} />

                <Divider />

                {booking.status === 'completed' ? (
                    <CompletedReturnDetails booking={booking} />
                ) : (
                    <ReturnForm form={form} booking={booking} />
                )}
            </div>
        </Modal>
    );
}

// Component ย่อยแสดงข้อมูลการจอง
function BookingInfoCard({ booking }) {
    return (
        <Card className="bg-gray-50 border-0">
            <div className="grid grid-cols-2 gap-x-4 gap-y-2">
                <div>
                    <span className="text-gray-500">รหัสการจอง:</span>{" "}
                    <span className="font-medium">{booking.booking_code}</span>
                </div>
                <div>
                    <span className="text-gray-500">ลูกค้า:</span>{" "}
                    <span className="font-medium">{booking.customer_name}</span>
                </div>
                <div>
                    <span className="text-gray-500">รถ:</span>{" "}
                    <span className="font-medium">{booking.car_model}</span>
                </div>
                <div>
                    <span className="text-gray-500">ทะเบียน:</span>{" "}
                    <span className="font-medium">{booking.license_plate}</span>
                </div>
                <div>
                    <span className="text-gray-500">วันที่เริ่มเช่า:</span>{" "}
                    <span className="font-medium">{moment(booking.start_date).format('DD/MM/YYYY')}</span>
                </div>
                <div>
                    <span className="text-gray-500">วันที่สิ้นสุด:</span>{" "}
                    <span className="font-medium">{moment(booking.end_date).format('DD/MM/YYYY')}</span>
                </div>
                <div>
                    <span className="text-gray-500">เลขไมล์เริ่มต้น:</span>{" "}
                    <span className="font-medium">{booking.initial_mileage.toLocaleString()} กม.</span>
                </div>
                {booking.status === 'completed' && (
                    <div>
                        <span className="text-gray-500">ใช้ไปทั้งหมด:</span>{" "}
                        <span className="font-medium text-blue-600">
                            {(booking.return_mileage - booking.initial_mileage).toLocaleString()} กม.
                        </span>
                    </div>
                )}
                <div>
                    <span className="text-gray-500">เงินมัดจำ:</span>{" "}
                    <span className="font-medium">{booking.deposit_amount.toLocaleString()} บาท</span>
                </div>
                {booking.status === 'completed' && (
                    <div>
                        <span className="text-gray-500">เงินที่คืน:</span>{" "}
                        <span className="font-medium text-green-600">
                            {booking.refund_amount.toLocaleString()} บาท
                        </span>
                    </div>
                )}
            </div>
        </Card>
    );
}

// Component ย่อยแสดงรายละเอียดการคืนรถ (กรณีคืนรถแล้ว)
function CompletedReturnDetails({ booking }) {
    return (
        <div className="space-y-4">
            <div>
                <h3 className="font-medium mb-2">รายละเอียดการคืนรถ</h3>
                <Card className="bg-gray-50 border-0">
                    <div className="grid grid-cols-2 gap-x-4 gap-y-2">
                        <div>
                            <span className="text-gray-500">วันที่คืนรถ:</span>{" "}
                            <span className="font-medium">{moment(booking.return_date).format('DD/MM/YYYY HH:mm')}</span>
                        </div>
                        <div>
                            <span className="text-gray-500">เลขไมล์เมื่อคืนรถ:</span>{" "}
                            <span className="font-medium">{booking.return_mileage.toLocaleString()} กม.</span>
                        </div>
                        <div className="col-span-2">
                            <span className="text-gray-500">สถานะความเสียหาย:</span>{" "}
                            {booking.has_damage ? (
                                <span className="text-red-500 font-medium">มีความเสียหาย</span>
                            ) : (
                                <span className="text-green-500 font-medium">ไม่มีความเสียหาย</span>
                            )}
                        </div>
                        {booking.has_damage && (
                            <div className="col-span-2">
                                <span className="text-gray-500">รายละเอียดความเสียหาย:</span>{" "}
                                <div className="mt-1 p-2 bg-white border border-gray-200 rounded">
                                    {booking.damage_description}
                                </div>
                            </div>
                        )}
                        <div className="col-span-2">
                            <Divider className="my-2" />
                        </div>
                        <div>
                            <span className="text-gray-500">เงินมัดจำที่รับไว้:</span>{" "}
                            <span className="font-medium">{booking.deposit_amount.toLocaleString()} บาท</span>
                        </div>
                        <div>
                            <span className="text-gray-500">เงินมัดจำที่คืน:</span>{" "}
                            <span className="font-medium text-green-600">{booking.refund_amount.toLocaleString()} บาท</span>
                        </div>
                        {booking.deposit_amount !== booking.refund_amount && (
                            <div className="col-span-2">
                                <span className="text-gray-500">หัก:</span>{" "}
                                <span className="font-medium text-red-600">
                                    {(booking.deposit_amount - booking.refund_amount).toLocaleString()} บาท
                                </span>
                                {booking.has_damage && (
                                    <span className="ml-2 text-xs text-gray-500">(เนื่องจากมีความเสียหาย)</span>
                                )}
                            </div>
                        )}
                    </div>
                </Card>
            </div>
        </div>
    );
}

// Component ย่อยสำหรับฟอร์มบันทึกการคืนรถ
function ReturnForm({ form, booking }) {
    return (
        <Form
            form={form}
            layout="vertical"
            requiredMark={false}
        >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Form.Item
                    name="return_date"
                    label="วันที่คืนรถ"
                    rules={[{ required: true, message: 'กรุณาเลือกวันที่' }]}
                >
                    <DatePicker
                        className="w-full"
                        format="DD/MM/YYYY"
                        placeholder="เลือกวันที่"
                    />
                </Form.Item>

                <Form.Item
                    name="return_time"
                    label="เวลาคืนรถ"
                    rules={[{ required: true, message: 'กรุณาเลือกเวลา' }]}
                >
                    <TimePicker
                        className="w-full"
                        format="HH:mm"
                        placeholder="เลือกเวลา"
                    />
                </Form.Item>
            </div>

            <Form.Item
                name="return_mileage"
                label="เลขไมล์ปัจจุบัน (กม.)"
                rules={[
                    { required: true, message: 'กรุณาระบุเลขไมล์' },
                    {
                        validator: (_, value) => {
                            if (value && value <= booking.initial_mileage) {
                                return Promise.reject('เลขไมล์ปัจจุบันต้องมากกว่าเลขไมล์เริ่มต้น');
                            }
                            return Promise.resolve();
                        }
                    }
                ]}
            >
                <InputNumber
                    className="w-full"
                    min={booking.initial_mileage + 1}
                    formatter={value => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
                    parser={value => value.replace(/\$\s?|(,*)/g, '')}
                />
            </Form.Item>

            <Divider>ข้อมูลค่ามัดจำ</Divider>

            <div className="bg-gray-50 p-3 rounded mb-4">
                <div className="flex justify-between items-center">
                    <span>
                        <span className="text-gray-600">เงินมัดจำที่รับไว้:</span>
                        <span className="ml-2 font-medium">{booking.deposit_amount.toLocaleString()} บาท</span>
                    </span>
                </div>
            </div>

            <Form.Item
                name="refund_amount"
                label="จำนวนเงินมัดจำที่ต้องการคืน (บาท)"
                extra={
                    <div className="text-xs text-gray-500 mt-1">
                        <div>• ระบุจำนวนเงินที่ต้องการคืนให้ลูกค้า หลังจากตรวจสอบความเสียหายและค่าใช้จ่ายเพิ่มเติมแล้ว</div>
                        <div>• หากไม่มีความเสียหาย ควรคืนเงินมัดจำเต็มจำนวน</div>
                    </div>
                }
                rules={[
                    { required: true, message: 'กรุณาระบุจำนวนเงินที่ต้องการคืน' },
                    {
                        validator: (_, value) => {
                            if (value && value > booking.deposit_amount) {
                                return Promise.reject(`จำนวนเงินที่คืนต้องไม่เกิน ${booking.deposit_amount.toLocaleString()} บาท`);
                            }
                            return Promise.resolve();
                        }
                    }
                ]}
            >
                <InputNumber
                    className="w-full"
                    min={0}
                    max={booking.deposit_amount}
                    formatter={value => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
                    parser={value => value.replace(/\$\s?|(,*)/g, '')}
                    addonAfter="บาท"
                />
            </Form.Item>

            <Form.Item
                name="has_damage"
                valuePropName="checked"
            >
                <Checkbox>มีความเสียหายของรถ</Checkbox>
            </Form.Item>

            <Form.Item
                name="damage_description"
                label="รายละเอียดความเสียหาย"
                dependencies={['has_damage']}
                rules={[
                    ({ getFieldValue }) => ({
                        validator(_, value) {
                            if (getFieldValue('has_damage') && !value) {
                                return Promise.reject('กรุณาระบุรายละเอียดความเสียหาย');
                            }
                            return Promise.resolve();
                        },
                    }),
                ]}
            >
                <TextArea
                    rows={4}
                    placeholder="ระบุตำแหน่งและรายละเอียดความเสียหาย"
                />
            </Form.Item>
        </Form>
    );
}