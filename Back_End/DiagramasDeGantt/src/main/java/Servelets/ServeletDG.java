/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/JSP_Servlet/Servlet.java to edit this template
 */
package Servelets;

import API.DB;
import java.io.IOException;
import java.io.PrintWriter;
import java.sql.DriverManager;
import javax.servlet.ServletException;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.sql.*;

public class ServeletDG extends HttpServlet 
{
  private transient Connection con;
  private   Statement  stmtquery; 
  private ResultSet   rs;  
  
    protected void doGet(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, IOException {
        // Redirigimos GET a POST
        doPost(request, response);
    }
    
    @Override
    protected void doPost(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, IOException 
    {
         response.setContentType("text/html;charset=UTF-8");
         String usuario=request.getParameter("usuario");
         String password=request.getParameter("password");         
         PrintWriter out = response.getWriter();
            out.println("<!DOCTYPE html>");
            out.println("<html>");
            out.println("<head>");
            out.println("<title>Servlet ServletHola</title>");            
            out.println("</head>");
            out.println("<body>");
         try
        {
        DB bd= new DB();
        bd.setConnection("com.mysql.cj.jdbc.Driver", "jdbc:mysql://localhost/usuarios");
        ResultSet rs=bd.executeQuery("select * from login where USERNAME='"+usuario+"' and PASSWORD='"+password+"';");
        if(rs.next())
        {
            String usuariovalido=rs.getString("USERNAME");
            out.println("<h1>"+usuariovalido+"</h1>");
        }
        }
        catch(Exception e)
        {
        e.printStackTrace();
        }
            out.println("</body>");
            out.println("</html>");

    }


}