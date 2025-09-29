import { GridComponent, ColumnsDirective, ColumnDirective, Resize, Sort, ContextMenu, Filter, Page, ExcelExport, PdfExport, Edit, Inject } from '@syncfusion/ej2-react-grids';
import React, { useEffect, useState } from 'react';

import { ordersData, contextMenuItems, ordersGrid } from '../data/dummy';
import { Header, Button } from '../components';
import { useStateContext } from '../contexts/ContextProvider';
import { useNavigate } from "react-router-dom";

const Orders = () => {
  const editing = { allowDeleting: true, allowEditing: true, showConfirmDialog: false, showDeleteConfirmDialog: false };
  const [feedbacks, setFeedbacks] = useState([]);
  const { currentColor, currentMode } = useStateContext();
  const navigate = useNavigate();
    const role = localStorage.getItem('role');

    useEffect(() => {

      const fetchFeedbacks = async () => {
        try {
          const res = await fetch('http://localhost:8080/spring-boot/api/feedbacks', {
            headers: {
              'content-type': 'application/json',
              
              'Authorization': `Bearer ${localStorage.getItem('token')}`
            },
          });
          if (res.ok) {
            const data = await res.json();
            setFeedbacks(data);
          } else {
            console.error('Failed to fetch feedbacks');
          }
        } catch (error) {
          console.error('Error fetching feedbacks:', error);
        }
    };
    fetchFeedbacks();
  }, []);

const gridFeedbackStatus = (props) => {
  const status = props.status || "PENDING"; // fallback si null
  const getStatusColor = (status) => {
    switch(status) {
      case 'PENDING': return 'orange';
      case 'APPROVED': return 'green';
      case 'REJECTED': return 'red';
      default: return 'gray';
    }
  }
    return (
      <button
        type="button"
        style={{ background: getStatusColor(status) }}
        className="text-white py-1 px-2 capitalize rounded-2xl text-md"
      >
        {status}
      </button>
  );

};

const feedbacksColumns = [
  //{ field: 'id', headerText: 'ID', textAlign: 'Center', width: 100 },
  { headerText: 'Skill', textAlign: 'Center', width: 200, valueAccessor: (field, data) => data.skill?.name || "N/A" },
  { field: 'rating', headerText: 'Rating', textAlign: 'Center', width: 100 },
  { headerText: 'User', textAlign: 'Center', width: 150, valueAccessor: (field, data) => data.receivedBy ? `${data.receivedBy.firstName || ""} ${data.receivedBy.lastName || ""}`.trim() : "N/A" },
  { headerText: 'Team', textAlign: 'Center', width: 150, valueAccessor: (field, data) => data.receivedBy?.team?.name || "N/A" },
  { field: 'dateFeedback', headerText: 'Date Feedback', textAlign: 'Center', width: 180, valueAccessor: (field, data) => data.dateFeedback ? new Date(data.dateFeedback).toLocaleString() : "N/A" },
  { field: 'status', headerText: 'Status', textAlign: 'Center', width: 150, template: gridFeedbackStatus },
];

const hundleAddFeedback = () => {
    navigate('/add-feedback');
}

  return (
    <div className="m-2 md:m-10 mt-24 p-2 md:p-10 bg-white rounded-3xl">
      <div className="flex justify-between items-center mb-4">
        <Header category="" title="Feedbacks" />
        {role !== 'admin' && (
          <Button
            color="white"
            bgColor={currentColor}
            text="add feedback"
            borderRadius="10px"
            onClick={hundleAddFeedback}
          />
        )}
      </div>
      <GridComponent
        id="gridcomp"
        dataSource={feedbacks}
        allowPaging
        allowSorting
        allowExcelExport
        allowPdfExport
        contextMenuItems={contextMenuItems}
        editSettings={editing}
      >
        <ColumnsDirective>
          {/* eslint-disable-next-line react/jsx-props-no-spreading */}
          {feedbacksColumns.map((item, index) => <ColumnDirective key={index} {...item} />)}
        </ColumnsDirective>
        <Inject services={[Resize, Sort, ContextMenu, Filter, Page, ExcelExport, Edit, PdfExport]} />
      </GridComponent>
    </div>
  );
};
export default Orders;
